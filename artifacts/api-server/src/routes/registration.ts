import { Router, type IRouter, type RequestHandler } from "express";
import * as z from "zod";
import {
  FUTURE_MUN_EVENT,
  FUTURE_MUN_EVENT_IDS,
  FUTURE_MUN_EVENT_LABEL,
  SubmitRegistrationBody,
  futureMunRegistrationSchema,
  registrationAvailability,
} from "@workspace/api-zod";
import { connectMongoDB } from "../lib/mongodb";
import { enqueueSheetSubmission } from "../lib/google-sheets-sync/runtime";
import Registration from "../models/Registration";
import { requireAdmin } from "../middleware/requireAdmin";

const router: IRouter = Router();

const legacyForumEvents = ["intramun-2026", "synthesis-2026", "policy-x"];

const requireOpenForum: RequestHandler = (_req, res, next) => {
  if (!registrationAvailability.forum.registrationOpen) {
    res.status(403).json({ error: "Forum registration is currently closed." });
    return;
  }
  next();
};

const checkLegacyForumRegistration: RequestHandler = (req, res, next) => {
  const event: unknown = req.body?.event;
  if (legacyForumEvents.some((id) => id === event)) {
    requireOpenForum(req, res, next);
    return;
  }
  next();
};

const PersonSchema = z.object({
  name: z.string().min(2).max(100),
  classSection: z.string().min(1).max(50),
  rollNumber: z.string().min(1).max(30),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
});

const PortfolioPrefSchema = z.object({
  committee: z.string().min(1),
  portfolios: z.tuple([
    z.string().min(1, "Portfolio preference 1 is required"),
    z.string().min(1, "Portfolio preference 2 is required"),
    z.string().min(1, "Portfolio preference 3 is required"),
  ]),
});

const IntraMUNBody = z.object({
  name: z.string().min(2).max(100),
  classSection: z.string().min(1).max(50),
  rollNumber: z.string().min(1).max(30),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  munExperience: z.string().min(1).max(2000),
  committeePreferences: z.array(z.string()).min(1).max(8),
  portfolioPreferences: z.array(PortfolioPrefSchema).optional(),
});

const SynthesisBody = z.object({
  name: z.string().min(2).max(100),
  classSection: z.string().min(1).max(50),
  rollNumber: z.string().min(1).max(30),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  synthesisFormat: z.enum([
    "devils-advocate",
    "ethical-gauntlet",
    "both",
  ]),
  teammate: PersonSchema.optional(),
});

const PolicyXBody = z.object({
  participant1: PersonSchema,
  participant2: PersonSchema,
  institutionPreference1: z.enum([
    "DRDO",
    "NHRC",
    "Supreme Court of India",
    "RBI",
  ]),
  institutionPreference2: z.enum([
    "DRDO",
    "NHRC",
    "Supreme Court of India",
    "RBI",
  ]),
});

router.post("/register", checkLegacyForumRegistration, async (req, res): Promise<void> => {
  req.log.info("Registration submission received");

  const parsed = SubmitRegistrationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn("Registration validation failed");
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.errors.map((e) => e.message),
    });
    return;
  }

  const { name, email, phone, college, event, experienceLevel } = parsed.data;

  try {
    await connectMongoDB();
    const registration = new Registration({ name, email, phone, college, event, experienceLevel });
    const saved = await registration.save();
    await enqueueSheetSubmission(req, "registrations", saved);
    req.log.info({ id: String(saved._id), event: saved.event }, "Registration saved");
    res.status(201).json({
      success: true,
      message: "Registration submitted successfully! We will contact you shortly.",
      id: String(saved._id),
    });
  } catch (err) {
    req.log.error({ errorType: err instanceof Error ? err.name : "unknown" }, "Failed to save registration");
    res.status(500).json({ error: "Failed to save registration. Please try again." });
  }
});

router.post("/register/forum/intramun", requireOpenForum, async (req, res): Promise<void> => {
  const parsed = IntraMUNBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed", details: parsed.error.errors.map((e) => e.message) });
    return;
  }
  const { name, classSection, rollNumber, email, phone, munExperience, committeePreferences, portfolioPreferences } = parsed.data;
  try {
    await connectMongoDB();
    const registration = new Registration({
      conference: "The Forum",
      event: "IntraMUN 2026",
      name, email, phone, classSection, rollNumber, munExperience, committeePreferences,
      ...(portfolioPreferences ? { portfolioPreferences } : {}),
    });
    const saved = await registration.save();
    await enqueueSheetSubmission(req, "registrations", saved);
    req.log.info({ id: String(saved._id) }, "IntraMUN registration saved");
    res.status(201).json({ success: true, message: "Registration submitted successfully!", id: String(saved._id) });
  } catch (err) {
    req.log.error({ errorType: err instanceof Error ? err.name : "unknown" }, "Failed to save IntraMUN registration");
    res.status(500).json({ error: "Failed to save registration. Please try again." });
  }
});

router.post("/register/forum/synthesis", requireOpenForum, async (req, res): Promise<void> => {
  const parsed = SynthesisBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed", details: parsed.error.errors.map((e) => e.message) });
    return;
  }
  const { name, classSection, rollNumber, email, phone, synthesisFormat, teammate } = parsed.data;
  try {
    await connectMongoDB();
    const registration = new Registration({
      conference: "The Forum",
      event: "Synthesis 2026",
      name, email, phone, classSection, rollNumber, synthesisFormat,
      ...(teammate ? { teammate } : {}),
    });
    const saved = await registration.save();
    await enqueueSheetSubmission(req, "registrations", saved);
    req.log.info({ id: String(saved._id) }, "Synthesis registration saved");
    res.status(201).json({ success: true, message: "Registration submitted successfully!", id: String(saved._id) });
  } catch (err) {
    req.log.error({ errorType: err instanceof Error ? err.name : "unknown" }, "Failed to save Synthesis registration");
    res.status(500).json({ error: "Failed to save registration. Please try again." });
  }
});

router.post("/register/forum/policyx", requireOpenForum, async (req, res): Promise<void> => {
  const parsed = PolicyXBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed", details: parsed.error.errors.map((e) => e.message) });
    return;
  }
  const { participant1, participant2, institutionPreference1, institutionPreference2 } = parsed.data;
  try {
    await connectMongoDB();
    const registration = new Registration({
      conference: "The Forum",
      event: "Policy X 2026",
      name: participant1.name,
      email: participant1.email,
      phone: participant1.phone,
      classSection: participant1.classSection,
      rollNumber: participant1.rollNumber,
      participant2,
      institutionPreference1,
      institutionPreference2,
    });
    const saved = await registration.save();
    await enqueueSheetSubmission(req, "registrations", saved);
    req.log.info({ id: String(saved._id) }, "Policy X registration saved");
    res.status(201).json({ success: true, message: "Registration submitted successfully!", id: String(saved._id) });
  } catch (err) {
    req.log.error({ errorType: err instanceof Error ? err.name : "unknown" }, "Failed to save Policy X registration");
    res.status(500).json({ error: "Failed to save registration. Please try again." });
  }
});

router.post("/register/future-mun", async (req, res): Promise<void> => {
  const parsed = futureMunRegistrationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Please correct the highlighted fields.",
      details: parsed.error.issues.map(({ path, message }) => ({ field: path.join("."), message })),
    });
    return;
  }

  const { preferences, ...participant } = parsed.data;
  try {
    await connectMongoDB();
    const registration = await Registration.create({
      ...participant,
      conference: FUTURE_MUN_EVENT_LABEL,
      event: FUTURE_MUN_EVENT,
      committeePreferences: preferences.map(({ committee }) => committee),
      portfolioPreferences: preferences,
    });
    await enqueueSheetSubmission(req, "registrations", registration);
    res.status(201).json({ success: true, id: String(registration._id) });
  } catch (err) {
    req.log.error({ errorType: err instanceof Error ? err.name : "unknown" }, "Failed to save Future MUN registration");
    res.status(500).json({ error: "Failed to save registration. Please try again." });
  }
});

router.get("/registrations", requireAdmin, async (req, res): Promise<void> => {
  try {
    await connectMongoDB();

    const filter: Record<string, unknown> = {};
    if (req.query["conference"]) filter["conference"] = req.query["conference"];
    if (typeof req.query["event"] === "string") {
      const event = req.query["event"];
      filter["event"] = FUTURE_MUN_EVENT_IDS.some((id) => id === event)
        ? { $in: FUTURE_MUN_EVENT_IDS }
        : event;
    }

    const registrations = await Registration.find(filter).sort({ submittedAt: 1 });

    res.json({
      registrations: registrations.map((r) => ({
        id: String(r._id),
        name: r.name,
        email: r.email,
        phone: r.phone,
        college: r.college ?? "",
        classSection: r.classSection ?? "",
        rollNumber: r.rollNumber ?? "",
        conference: r.conference ?? "",
        event: r.event,
        experienceLevel: r.experienceLevel ?? "",
        emailId: r.emailId ?? "",
        age: r.age ?? null,
        munExperience: r.munExperience ?? "",
        institutionCategory: r.institutionCategory ?? "",
        accommodation: r.accommodation ?? "",
        committeePreferences: r.committeePreferences ?? [],
        portfolioPreferences: r.portfolioPreferences ?? [],
        synthesisFormat: r.synthesisFormat ?? "",
        teammate: r.teammate ?? null,
        participant2: r.participant2 ?? null,
        institutionPreference: r.institutionPreference ?? "",
        institutionPreference1: r.institutionPreference1 ?? "",
        institutionPreference2: r.institutionPreference2 ?? "",
        submittedAt: r.submittedAt.toISOString(),
      })),
      total: registrations.length,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch registrations");
    res.status(500).json({ error: "Failed to fetch registrations." });
  }
});

router.get("/registrations/stats", requireAdmin, async (_req, res): Promise<void> => {
  try {
    await connectMongoDB();
    const all = await Registration.find().lean();
    const total = all.length;
    const byEvent: Record<string, number> = {};
    for (const r of all) {
      byEvent[r.event] = (byEvent[r.event] ?? 0) + 1;
    }
    res.json({ total, byEvent });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats." });
  }
});

export default router;
