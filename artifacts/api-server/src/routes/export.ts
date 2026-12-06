import { Router, type IRouter } from "express";
import * as XLSX from "xlsx";
import { FUTURE_MUN_EVENT_IDS, FUTURE_MUN_EVENT_LABEL } from "@workspace/api-zod";
import { connectMongoDB } from "../lib/mongodb";
import Registration from "../models/Registration";
import Contact from "../models/Contact";
import { requireAdmin } from "../middleware/requireAdmin";

const router: IRouter = Router();

// ── Helpers ───────────────────────────────────────────────────────────────────

const FORMAT_LABELS: Record<string, string> = {
  "devils-advocate": "Devil's Advocate: The Heretic's Defense (1V1)",
  "ethical-gauntlet": "Ethical Gauntlet (2V2)",
  "both": "Both",
};

function fmtTimestamp(date: Date): string {
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Normalise event string for fuzzy matching (removes spaces, punctuation, lowercases). */
const normalise = (s: string) =>
  s.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");

/** Create a single-event worksheet, always including headers. */
function makeSheet(
  headers: string[],
  rows: Record<string, string | number>[],
  colWidths: number[],
): XLSX.WorkSheet {
  if (rows.length === 0) {
    const ws = XLSX.utils.aoa_to_sheet([headers]);
    ws["!cols"] = colWidths.map((wch) => ({ wch }));
    return ws;
  }
  const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
  ws["!cols"] = colWidths.map((wch) => ({ wch }));
  return ws;
}

// ── Column/row builders ────────────────────────────────────────────────────────

const INTRAMUN_HEADERS = [
  "Submitted At",
  "Full Name",
  "Class & Section",
  "Register Number",
  "College Email ID",
  "Phone Number",
  "Previous MUN Experience",
  "1st Preference Committee",
  "1st Preference Portfolio 1",
  "1st Preference Portfolio 2",
  "1st Preference Portfolio 3",
  "2nd Preference Committee",
  "2nd Preference Portfolio 1",
  "2nd Preference Portfolio 2",
  "2nd Preference Portfolio 3",
  "3rd Preference Committee",
  "3rd Preference Portfolio 1",
  "3rd Preference Portfolio 2",
  "3rd Preference Portfolio 3",
];

const INTRAMUN_COL_WIDTHS = [
  22, 28, 18, 16, 34, 16, 50,
  24, 26, 26, 26,
  24, 26, 26, 26,
  24, 26, 26, 26,
];

const SYNTHESIS_HEADERS = [
  "Submitted At",
  "Participant 1 Full Name",
  "Participant 1 Class & Section",
  "Participant 1 Register Number",
  "Participant 1 College Email ID",
  "Participant 1 Phone Number",
  "Selected Format",
  "Participant 2 Full Name",
  "Participant 2 Class & Section",
  "Participant 2 Register Number",
  "Participant 2 College Email ID",
  "Participant 2 Phone Number",
];

const SYNTHESIS_COL_WIDTHS = [22, 28, 18, 16, 34, 16, 40, 28, 18, 16, 34, 16];

const POLICYX_HEADERS = [
  "Submitted At",
  "Participant 1 Full Name",
  "Participant 1 Class & Section",
  "Participant 1 Register Number",
  "Participant 1 College Email ID",
  "Participant 1 Phone Number",
  "Participant 2 Full Name",
  "Participant 2 Class & Section",
  "Participant 2 Register Number",
  "Participant 2 College Email ID",
  "Participant 2 Phone Number",
  "Institution Preference 1",
  "Institution Preference 2",
];

const POLICYX_COL_WIDTHS = [
  22, 28, 18, 16, 34, 16,
  28, 18, 16, 34, 16,
  26, 26,
];

type Reg = Awaited<ReturnType<typeof Registration.find>>[number] & {
  portfolioPreferences?: { committee: string; portfolios: string[] }[];
  committeePreferences?: string[];
};

const FUTURE_MUN_FIELDS = [
  "Reference ID", "Submitted At", "Event", "Email", "Full Name", "Email ID",
  "Contact Number (WhatsApp Enabled)", "Age", "MUN Experience (EB + Delegate)",
  "School/University/Institute", "Name of the Institution", "Accommodation (2 nights, 3 days)",
  "Legacy Experience Level",
];
const FUTURE_MUN_PREFERENCES = [1, 2, 3].flatMap((i) => [
  `Committee Preference ${i}`,
  ...[1, 2, 3].map((j) => `Preference ${i} — Portfolio ${j}`),
]);
const FUTURE_MUN_HEADERS = [...FUTURE_MUN_FIELDS, ...FUTURE_MUN_PREFERENCES];
const FUTURE_MUN_WIDTHS = [28, 22, 22, 34, 28, 34, 30, 9, 44, 30, 30, 29, 24,
  ...FUTURE_MUN_PREFERENCES.map((_, i) => i % 4 === 0 ? 23 : 29)];

function buildFutureMunRows(regs: Reg[]): Record<string, string | number>[] {
  return regs.map((reg) => {
    const fields = [
      String(reg._id), fmtTimestamp(new Date(reg.submittedAt)), reg.conference || reg.event,
      reg.email, reg.name, reg.emailId ?? "", reg.phone, reg.age ?? "",
      reg.munExperience ?? "", reg.institutionCategory ?? "", reg.college ?? "",
      reg.accommodation ?? "", reg.experienceLevel ?? "",
    ];
    const preferences = [0, 1, 2].flatMap((i) => {
      const preference = reg.portfolioPreferences?.[i];
      return [
        reg.committeePreferences?.[i] ?? preference?.committee ?? "",
        ...[0, 1, 2].map((j) => preference?.portfolios?.[j] ?? ""),
      ];
    });
    const values = [...fields, ...preferences];
    return Object.fromEntries(FUTURE_MUN_HEADERS.map((header, i) => [header, values[i] ?? ""]));
  });
}

function buildIntraMUNRows(regs: Reg[]): Record<string, string>[] {
  return regs.map((r) => {
    const pp = r.portfolioPreferences ?? [];
    const getPortfolios = (idx: number): [string, string, string] => {
      const entry = pp[idx];
      if (!entry) return ["", "", ""];
      const p = entry.portfolios ?? [];
      return [p[0] ?? "", p[1] ?? "", p[2] ?? ""];
    };
    const cp = r.committeePreferences ?? [];
    const [c1p1, c1p2, c1p3] = getPortfolios(0);
    const [c2p1, c2p2, c2p3] = getPortfolios(1);
    const [c3p1, c3p2, c3p3] = getPortfolios(2);

    return {
      "Submitted At": fmtTimestamp(new Date(r.submittedAt)),
      "Full Name": r.name ?? "",
      "Class & Section": r.classSection ?? "",
      "Register Number": r.rollNumber ?? "",
      "College Email ID": r.email ?? "",
      "Phone Number": r.phone ?? "",
      "Previous MUN Experience": r.munExperience ?? "",
      "1st Preference Committee": pp[0]?.committee ?? cp[0] ?? "",
      "1st Preference Portfolio 1": c1p1,
      "1st Preference Portfolio 2": c1p2,
      "1st Preference Portfolio 3": c1p3,
      "2nd Preference Committee": pp[1]?.committee ?? cp[1] ?? "",
      "2nd Preference Portfolio 1": c2p1,
      "2nd Preference Portfolio 2": c2p2,
      "2nd Preference Portfolio 3": c2p3,
      "3rd Preference Committee": pp[2]?.committee ?? cp[2] ?? "",
      "3rd Preference Portfolio 1": c3p1,
      "3rd Preference Portfolio 2": c3p2,
      "3rd Preference Portfolio 3": c3p3,
    };
  });
}

function buildSynthesisRows(regs: Reg[]): Record<string, string>[] {
  return regs.map((r) => {
    const t = r.teammate;
    return {
      "Submitted At": fmtTimestamp(new Date(r.submittedAt)),
      "Participant 1 Full Name": r.name ?? "",
      "Participant 1 Class & Section": r.classSection ?? "",
      "Participant 1 Register Number": r.rollNumber ?? "",
      "Participant 1 College Email ID": r.email ?? "",
      "Participant 1 Phone Number": r.phone ?? "",
      "Selected Format": r.synthesisFormat
        ? (FORMAT_LABELS[r.synthesisFormat] ?? r.synthesisFormat)
        : "",
      "Participant 2 Full Name": t?.name ?? "",
      "Participant 2 Class & Section": t?.classSection ?? "",
      "Participant 2 Register Number": t?.rollNumber ?? "",
      "Participant 2 College Email ID": t?.email ?? "",
      "Participant 2 Phone Number": t?.phone ?? "",
    };
  });
}

function buildPolicyXRows(regs: Reg[]): Record<string, string>[] {
  return regs.map((r) => ({
    "Submitted At": fmtTimestamp(new Date(r.submittedAt)),
    "Participant 1 Full Name": r.name ?? "",
    "Participant 1 Class & Section": r.classSection ?? "",
    "Participant 1 Register Number": r.rollNumber ?? "",
    "Participant 1 College Email ID": r.email ?? "",
    "Participant 1 Phone Number": r.phone ?? "",
    "Participant 2 Full Name": r.participant2?.name ?? "Not provided",
    "Participant 2 Class & Section": r.participant2?.classSection ?? "Not provided",
    "Participant 2 Register Number": r.participant2?.rollNumber ?? "Not provided",
    "Participant 2 College Email ID": r.participant2?.email ?? "Not provided",
    "Participant 2 Phone Number": r.participant2?.phone ?? "Not provided",
    "Institution Preference 1": r.institutionPreference1 ?? r.institutionPreference ?? "",
    "Institution Preference 2": r.institutionPreference2 ?? "",
  }));
}

/**
 * Build the overview "Registrations" sheet — all three events stacked vertically
 * in one worksheet with title rows, event-specific headers, data, and blank separators.
 */
function buildOverviewSheet(
  intraMUNRegs: Reg[],
  synthesisRegs: Reg[],
  policyXRegs: Reg[],
  futureMunRegs: Reg[],
): XLSX.WorkSheet {
  const aoa: (string | number | null)[][] = [];

  const sections: {
    title: string;
    headers: string[];
    rows: Record<string, string | number>[];
  }[] = [
    {
      title: "IntraMUN 2026 — Registrations",
      headers: INTRAMUN_HEADERS,
      rows: buildIntraMUNRows(intraMUNRegs),
    },
    {
      title: "Synthesis 2026 — Registrations",
      headers: SYNTHESIS_HEADERS,
      rows: buildSynthesisRows(synthesisRegs),
    },
    {
      title: "Policy X 2026 — Registrations",
      headers: POLICYX_HEADERS,
      rows: buildPolicyXRows(policyXRegs),
    },
    {
      title: "Future MUN — Registrations",
      headers: FUTURE_MUN_HEADERS,
      rows: buildFutureMunRows(futureMunRegs),
    },
  ];

  for (let i = 0; i < sections.length; i++) {
    const { title, headers, rows } = sections[i];

    // Title row
    aoa.push([title]);
    // Header row
    aoa.push(headers);
    // Data rows or placeholder
    if (rows.length === 0) {
      aoa.push(["No registrations yet"]);
    } else {
      for (const row of rows) {
        aoa.push(headers.map((h) => row[h] ?? ""));
      }
    }
    // Two blank rows between sections (skip after last)
    if (i < sections.length - 1) {
      aoa.push([]);
      aoa.push([]);
    }
  }

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = FUTURE_MUN_WIDTHS.map((width, i) => ({ wch: Math.max(width, INTRAMUN_COL_WIDTHS[i] ?? 0) }));
  return ws;
}

// ── Registration export ────────────────────────────────────────────────────────
//
//  ?event=overview  (or omitted)  → single "Registrations" sheet, all events stacked
//  ?event=intramun                → single "IntraMUN" sheet
//  ?event=synthesis               → single "Synthesis" sheet
//  ?event=policyx                 → single "Policy X" sheet
//  ?event=futuremun               → single "Future MUN" sheet
//
router.get("/registrations/export", requireAdmin, async (req, res): Promise<void> => {
  const eventParam = typeof req.query["event"] === "string"
    ? req.query["event"].toLowerCase()
    : "overview";

  const order = req.query["order"] === "desc" ? -1 : 1;

  req.log.info({ eventParam, order }, "Export registrations requested");

  try {
    await connectMongoDB();

    // Fetch ALL registrations — no hard-coded event filter so nothing is silently excluded.
    const allRegs = (await Registration.find({}).sort({ submittedAt: order }).lean()) as Reg[];

    const intraMUNRegs  = allRegs.filter((r) => normalise(r.event ?? "").includes("intramun"));
    const synthesisRegs = allRegs.filter((r) => normalise(r.event ?? "").includes("synthesis"));
    const policyXRegs   = allRegs.filter((r) => normalise(r.event ?? "").includes("policyx"));
    const futureMunRegs = allRegs.filter((r) => FUTURE_MUN_EVENT_IDS.some((id) => id === r.event));

    const workbook = XLSX.utils.book_new();
    let filename: string;

    if (eventParam === "intramun") {
      XLSX.utils.book_append_sheet(
        workbook,
        makeSheet(INTRAMUN_HEADERS, buildIntraMUNRows(intraMUNRegs), INTRAMUN_COL_WIDTHS),
        "IntraMUN",
      );
      filename = "DPS-MUNSOC-IntraMUN-Registrations.xlsx";

    } else if (eventParam === "synthesis") {
      XLSX.utils.book_append_sheet(
        workbook,
        makeSheet(SYNTHESIS_HEADERS, buildSynthesisRows(synthesisRegs), SYNTHESIS_COL_WIDTHS),
        "Synthesis",
      );
      filename = "DPS-MUNSOC-Synthesis-Registrations.xlsx";

    } else if (eventParam === "policyx") {
      XLSX.utils.book_append_sheet(
        workbook,
        makeSheet(POLICYX_HEADERS, buildPolicyXRows(policyXRegs), POLICYX_COL_WIDTHS),
        "Policy X",
      );
      filename = "DPS-MUNSOC-Policy-X-Registrations.xlsx";

    } else if (eventParam === "futuremun" || eventParam === "future-mun") {
      XLSX.utils.book_append_sheet(
        workbook,
        makeSheet(FUTURE_MUN_HEADERS, buildFutureMunRows(futureMunRegs), FUTURE_MUN_WIDTHS),
        "Future MUN",
      );
      filename = `DPS-MUNSOC-${FUTURE_MUN_EVENT_LABEL.replaceAll(" ", "-")}-Registrations.xlsx`;
    } else {
      XLSX.utils.book_append_sheet(
        workbook,
        buildOverviewSheet(intraMUNRegs, synthesisRegs, policyXRegs, futureMunRegs),
        "Registrations",
      );
      filename = "DPS-MUNSOC-Registrations.xlsx";
    }

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (err) {
    req.log.error({ err }, "Failed to export registrations");
    res.status(500).json({ error: "Failed to export registrations." });
  }
});

// ── Contacts export (unchanged) ────────────────────────────────────────────────

router.get("/contacts/export", requireAdmin, async (req, res): Promise<void> => {
  req.log.info("Export contacts requested");

  try {
    await connectMongoDB();

    const contacts = await Contact.find().sort({ submittedAt: 1 }).lean();

    const rows = contacts.map((c) => ({
      "Name": c.name,
      "Email": c.email,
      "Message": c.message,
      "Submitted At": fmtTimestamp(new Date(c.submittedAt)),
    }));

    const worksheet = makeSheet(
      ["Name", "Email", "Message", "Submitted At"],
      rows,
      [28, 32, 60, 22],
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Contacts");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="contacts.xlsx"');
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (err) {
    req.log.error({ err }, "Failed to export contacts");
    res.status(500).json({ error: "Failed to export contacts." });
  }
});

export default router;
