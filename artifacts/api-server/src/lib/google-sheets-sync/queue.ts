import { createHash, randomUUID } from "node:crypto";
import mongoose, { type mongo } from "mongoose";
import { SyncFailure, type SheetsAdapter } from "./client";
import {
  contactRow, firstDataRow, registrationRow, sheetFor, sourceCollections,
  type ContactSource, type DataSheet, type RegistrationSource, type SourceCollection, type SyncSource,
} from "./rows";

type JobStatus = "pending" | "processing" | "retry" | "synced";
type Failure = Pick<SyncFailure, "code" | "status">;
type Job = {
  _id: string;
  sourceCollection: SourceCollection;
  sourceId: mongo.ObjectId;
  event: string;
  status: JobStatus;
  attempts: number;
  nextAttemptAt: Date | null;
  createdAt: Date;
  lastAttemptAt?: Date;
  syncedAt?: Date;
  lastError?: Failure;
  lease?: string;
  row?: number;
};
type Progress = {
  _id: string;
  destination?: string;
  activatedAt?: Date;
  googleRetryAt?: Date;
  row?: number;
};
type Submission = SyncSource & { event?: string };
type SyncLog = (failure: Failure, context: "job" | "workbook", attempts?: number) => void;

const leaseTimeMs = 90_000;
const requestBudgetMs = 750;
const reconcileBatchSize = 100;
const reconcileIntervalMs = 300_000;
const durable = { writeConcern: { w: "majority" as const } };
const readyStatuses: JobStatus[] = ["pending", "retry", "processing"];

function makeJob(sourceCollection: SourceCollection, source: Submission, now: Date): Job {
  return {
    _id: sourceCollection + ":" + source._id.toHexString(),
    sourceCollection,
    sourceId: source._id,
    event: sourceCollection === "contacts" ? "contact" : (source.event ?? ""),
    status: "pending",
    attempts: 0,
    createdAt: now,
    nextAttemptAt: now,
  };
}

function failureFrom(error: unknown): SyncFailure {
  return error instanceof SyncFailure ? error : new SyncFailure("database");
}

function retryTime(now: Date, attempt: number, error: SyncFailure): Date {
  const base = Math.min(5000 * 2 ** Math.min(attempt - 1, 10), 3_600_000);
  const providerDelay = error.retryAfterMs ?? (error.status === 429 ? 60_000 : 0);
  return new Date(now.getTime() + Math.max(base + Math.floor(Math.random() * 1000), providerDelay));
}

export class RegistrationSheetSync {
  private readonly jobs: mongo.Collection<Job>;
  private readonly progress: mongo.Collection<Progress>;
  private readonly destination: string;
  private activatedAt?: Date;
  private indexesReady = false;
  private workbookFailures = 0;
  private readonly scanAfter: Partial<Record<SourceCollection, mongo.ObjectId>> = {};
  private readonly scanDue: Partial<Record<SourceCollection, number>> = {};

  constructor(
    private readonly db: mongo.Db,
    spreadsheetId: string,
    private readonly startAt: Date,
    private readonly sheets: SheetsAdapter,
    private readonly logFailure: SyncLog,
    private readonly clock = () => new Date(),
  ) {
    this.jobs = db.collection<Job>("google_sheets_sync_jobs");
    this.progress = db.collection<Progress>("google_sheets_sync_state");
    this.destination = createHash("sha256").update(spreadsheetId).digest("hex");
  }

  private async activation(timeoutMS?: number): Promise<Date> {
    if (this.activatedAt) return this.activatedAt;
    const filter = { _id: "activation" };
    let activation: Progress | null;
    try {
      activation = await this.progress.findOneAndUpdate(filter, {
        $setOnInsert: { activatedAt: this.startAt, destination: this.destination },
      }, { upsert: true, returnDocument: "after", timeoutMS, ...durable });
    } catch (error) {
      if (!(error instanceof mongoose.mongo.MongoServerError) || error.code !== 11000) throw error;
      activation = await this.progress.findOne(filter, { timeoutMS });
    }
    if (activation?.destination !== this.destination || !activation.activatedAt) {
      throw new SyncFailure("destination_layout");
    }
    this.activatedAt = activation.activatedAt;
    return activation.activatedAt;
  }

  async enqueue(source: SourceCollection, document: Submission): Promise<void> {
    const cutoff = await this.activation(requestBudgetMs);
    if (document.submittedAt < cutoff) return;
    const job = makeJob(source, document, this.clock());
    try {
      await this.jobs.updateOne({ _id: job._id }, { $setOnInsert: job }, {
        upsert: true, timeoutMS: requestBudgetMs, ...durable,
      });
    } catch (error) {
      if (!(error instanceof mongoose.mongo.MongoServerError) || error.code !== 11000) throw error;
      // Another request or the reconciliation worker already enqueued this document.
    }
  }

  async reconcile(): Promise<void> {
    const cutoff = await this.activation();
    const now = this.clock();
    const minimumId = mongoose.mongo.ObjectId.createFromTime(Math.floor(cutoff.getTime() / 1000));
    for (const source of sourceCollections) {
      if ((this.scanDue[source] ?? 0) > now.getTime()) continue;
      const after = this.scanAfter[source];
      // The existing _id index skips pre-activation documents. submittedAt enforces the precise cutoff.
      const documents = await this.db.collection<Submission>(source).find({
        _id: after ? { $gt: after } : { $gte: minimumId },
        submittedAt: { $gte: cutoff },
      }, { timeoutMS: 5000 }).project<Submission>({ _id: 1, submittedAt: 1, event: 1 }).sort({ _id: 1 }).limit(reconcileBatchSize).toArray();
      if (documents.length) {
        await this.jobs.bulkWrite(documents.map((document) => {
          const job = makeJob(source, document, now);
          return { updateOne: { filter: { _id: job._id }, update: { $setOnInsert: job }, upsert: true } };
        }), { ordered: false, timeoutMS: 5000, ...durable });
      }
      if (documents.length === reconcileBatchSize) {
        this.scanAfter[source] = documents[documents.length - 1]!._id;
      } else {
        // A fresh sweep also picks up a late write that landed behind the previous cursor.
        delete this.scanAfter[source];
        this.scanDue[source] = now.getTime() + reconcileIntervalMs;
      }
    }
  }

  private async reserveRow(job: Job, sheet: DataSheet, lease: string): Promise<number | undefined> {
    if (job.row !== undefined) return job.row;
    const counter = await this.progress.findOneAndUpdate({ _id: "row:" + sheet }, [
      { $set: { row: { $add: [{ $ifNull: ["$row", firstDataRow - 1] }, 1] } } },
    ], { upsert: true, returnDocument: "after", ...durable });
    if (counter?.row === undefined) throw new SyncFailure("database");
    const reservation = await this.jobs.updateOne({ _id: job._id, lease }, { $set: { row: counter.row } }, durable);
    return reservation.matchedCount === 1 ? counter.row : undefined;
  }

  private async publish(job: Job, lease: string): Promise<boolean> {
    const sheet = sheetFor(job.sourceCollection, job.event);
    if (!sheet) throw new SyncFailure("unsupported_event");
    if (job.attempts > 1 && await this.sheets.containsId(sheet, job.sourceId.toHexString())) return true;
    const values = sheet === "Contacts"
      ? await this.db.collection<ContactSource>("contacts").findOne({ _id: job.sourceId }).then((source) => source && contactRow(source))
      : await this.db.collection<RegistrationSource>("registrations").findOne({ _id: job.sourceId })
        .then((source) => source && registrationRow(sheet, source));
    if (!values) throw new SyncFailure("source_missing");
    const row = await this.reserveRow(job, sheet, lease);
    if (row === undefined) return false;
    // Once allocated, a retry always writes to the same row, even if Google's first request finishes late.
    await this.sheets.writeRow(sheet, row, values);
    return true;
  }

  private async setGoogleRetry(at: Date): Promise<void> {
    await this.progress.updateOne({ _id: "activation" }, { $max: { googleRetryAt: at } }, durable);
  }

  async runOnce(): Promise<void> {
    await this.activation();
    if (!this.indexesReady) {
      await this.jobs.createIndex({ status: 1, nextAttemptAt: 1 }, { name: "ready_jobs" });
      this.indexesReady = true;
    }
    const now = this.clock();
    const state = await this.progress.findOne({ _id: "activation" }, { projection: { googleRetryAt: 1 } });
    if (state?.googleRetryAt && state.googleRetryAt > now) return;

    const lease = randomUUID();
    const job = await this.jobs.findOneAndUpdate({
      status: { $in: readyStatuses },
      nextAttemptAt: { $lte: now },
    }, {
      $set: { status: "processing", lease, lastAttemptAt: now, nextAttemptAt: new Date(now.getTime() + leaseTimeMs) },
      $inc: { attempts: 1 },
    }, { returnDocument: "after", sort: { nextAttemptAt: 1 }, ...durable });

    try {
      // Initialize the blank workbook even when there are no submissions yet.
      await this.sheets.prepare();
      this.workbookFailures = 0;
      if (!job || !await this.publish(job, lease)) return;
      await this.jobs.updateOne({ _id: job._id, lease }, {
        $set: { status: "synced", syncedAt: this.clock(), nextAttemptAt: null },
        $unset: { lease: "", lastError: "" },
      }, durable);
    } catch (error) {
      const failure = failureFrom(error);
      const lastError: Failure = { code: failure.code, ...(failure.status === undefined ? {} : { status: failure.status }) };
      const attempts = job?.attempts ?? ++this.workbookFailures;
      const retryAt = retryTime(this.clock(), attempts, failure);
      this.logFailure(lastError, job ? "job" : "workbook", attempts);
      if (job) {
        await this.jobs.updateOne({ _id: job._id, lease }, {
          $set: { status: "retry", nextAttemptAt: retryAt, lastError },
          $unset: { lease: "" },
        }, durable);
      }
      if (!job || failure.retryAfterMs !== undefined || failure.status === 429 || failure.code === "credentials") {
        await this.setGoogleRetry(retryAt);
      }
    }
  }
}
