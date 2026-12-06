import { FUTURE_MUN_EVENT_IDS } from "@workspace/api-zod";
import type { Document, mongo } from "mongoose";
import type { IContact } from "../../models/Contact";
import type { IParticipant, IRegistration } from "../../models/Registration";

export type SourceCollection = "registrations" | "contacts";
export type DataSheet = "IntraMUN" | "Synthesis" | "PolicyX" | "Future MUN" | "Contacts";
export type CellValue = string | number;
export type SyncSource = {
  _id: mongo.ObjectId;
  submittedAt: Date;
  __v?: number;
};
export type RegistrationSource = SyncSource & Omit<IRegistration, keyof Document>;
export type ContactSource = SyncSource & Pick<IContact, "name" | "email" | "message">;

export const sourceCollections = ["registrations", "contacts"] as const;
export const eventSheets = ["IntraMUN", "Synthesis", "PolicyX", "Future MUN"] as const;
export const dataSheets = [...eventSheets, "Contacts"] as const;
export const firstDataRow = 3;

type Column = { title: string; width: number; kind?: "text" | "datetime" };
const column = (title: string, width: number, kind?: Column["kind"]): Column => ({ title, width, kind });
const baseColumns = [
  column("MongoDB Document ID", 220, "text"),
  column("Submitted At (IST)", 178, "datetime"),
  column("Full Name", 210),
  column("Email", 250),
];
const registrationColumns = [
  ...baseColumns,
  column("Contact Number", 155, "text"),
  column("Conference", 170),
  column("Event", 155),
  column("Institution Name", 220),
  column("Experience Level", 150),
  column("Class & Section", 135),
  column("Roll Number", 130, "text"),
];
const versionColumn = column("Document Version", 125);
const preferenceColumns = [
  column("Committee Preferences", 220),
  column("Portfolio Preferences by Committee", 360),
];
const participantColumns = (label: string) => [
  column(label + " Name", 205),
  column(label + " Email", 240),
  column(label + " Contact Number", 170, "text"),
  column(label + " Class & Section", 150),
  column(label + " Roll Number", 150, "text"),
];

export const columns: Record<DataSheet, readonly Column[]> = {
  IntraMUN: [
    ...registrationColumns,
    column("MUN Experience", 360),
    ...preferenceColumns,
    versionColumn,
  ],
  Synthesis: [
    ...registrationColumns,
    column("Synthesis Format", 160),
    ...participantColumns("Teammate"),
    ...preferenceColumns,
    versionColumn,
  ],
  PolicyX: [
    ...registrationColumns,
    ...participantColumns("Participant 2"),
    column("Institution Preference", 180),
    column("Institution Preference 1", 180),
    column("Institution Preference 2", 180),
    ...preferenceColumns,
    versionColumn,
  ],
  "Future MUN": [
    ...registrationColumns,
    column("Email ID", 250),
    column("Age", 75),
    column("MUN Experience", 360),
    column("School / College Category", 235),
    column("Accommodation", 125),
    ...[1, 2, 3].map((choice) => column("Committee Preference " + choice, 170)),
    ...[1, 2, 3].flatMap((choice) => [
      column("Committee " + choice + " (Portfolio Selection)", 180),
      ...[1, 2, 3].map((portfolio) => column("Committee " + choice + " Portfolio " + portfolio, 210)),
    ]),
    versionColumn,
  ],
  Contacts: [...baseColumns, column("Message", 490), versionColumn],
};

export function sheetFor(source: SourceCollection, event: string): DataSheet | undefined {
  if (source === "contacts") return "Contacts";
  if (FUTURE_MUN_EVENT_IDS.some((id) => id === event)) return "Future MUN";
  switch (event.toLowerCase().replaceAll(/[^a-z0-9]/g, "")) {
    case "intramun2026": return "IntraMUN";
    case "synthesis2026": return "Synthesis";
    case "policyx":
    case "policyx2026": return "PolicyX";
    default: return undefined;
  }
}

// Sheet dates are numeric serials in the workbook's Asia/Kolkata timezone.
export const sheetDate = (value: Date) => value.getTime() / 86_400_000 + 25_569 + 330 / 1440;
const cell = (value: CellValue | undefined | null): CellValue => value ?? "";

function participantRow(person?: IParticipant): CellValue[] {
  return [person?.name, person?.email, person?.phone, person?.classSection, person?.rollNumber].map(cell);
}

export function registrationRow(sheet: Exclude<DataSheet, "Contacts">, record: RegistrationSource): CellValue[] {
  const base = [
    record._id.toHexString(), sheetDate(record.submittedAt), record.name, record.email, record.phone,
    record.conference, record.event, record.college, record.experienceLevel, record.classSection, record.rollNumber,
  ].map(cell);
  const version = cell(record.__v);
  const preferences = [
    record.committeePreferences ? JSON.stringify(record.committeePreferences) : "",
    record.portfolioPreferences ? JSON.stringify(record.portfolioPreferences) : "",
  ];
  switch (sheet) {
    case "IntraMUN":
      return [...base, cell(record.munExperience), ...preferences, version];
    case "Synthesis":
      return [...base, cell(record.synthesisFormat), ...participantRow(record.teammate), ...preferences, version];
    case "PolicyX":
      return [
        ...base, ...participantRow(record.participant2), cell(record.institutionPreference),
        cell(record.institutionPreference1), cell(record.institutionPreference2), ...preferences, version,
      ];
    case "Future MUN":
      return [
        ...base, cell(record.emailId), cell(record.age), cell(record.munExperience),
        cell(record.institutionCategory), cell(record.accommodation),
        ...[0, 1, 2].map((choice) => cell(record.committeePreferences?.[choice])),
        ...[0, 1, 2].flatMap((choice) => {
          const preference = record.portfolioPreferences?.[choice];
          return [cell(preference?.committee), ...[0, 1, 2].map((index) => cell(preference?.portfolios[index]))];
        }),
        version,
      ];
  }
}

export function contactRow(record: ContactSource): CellValue[] {
  return [record._id.toHexString(), sheetDate(record.submittedAt), record.name, record.email, record.message, cell(record.__v)];
}
