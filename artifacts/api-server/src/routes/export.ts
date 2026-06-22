import { Router, type IRouter } from "express";
import * as XLSX from "xlsx";
import { connectMongoDB } from "../lib/mongodb";
import Registration from "../models/Registration";
import Contact from "../models/Contact";
import { requireAdmin } from "../middleware/requireAdmin";

const router: IRouter = Router();

// ── Helpers ───────────────────────────────────────────────────────────────────

const FORMAT_LABELS: Record<string, string> = {
  "devils-advocate": "Devil's Advocate: The Heretic's Defense",
  "ethical-gauntlet": "Ethical Gauntlet",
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

/** Create a worksheet from rows, always including headers even when rows is empty. */
function makeSheet(
  headers: string[],
  rows: Record<string, string>[],
  colWidths: number[],
): XLSX.WorkSheet {
  if (rows.length === 0) {
    // Build an empty sheet with just the header row
    const ws = XLSX.utils.aoa_to_sheet([headers]);
    ws["!cols"] = colWidths.map((wch) => ({ wch }));
    return ws;
  }
  const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
  ws["!cols"] = colWidths.map((wch) => ({ wch }));
  return ws;
}

// ── Registration export — multi-sheet workbook ─────────────────────────────────

router.get("/registrations/export", requireAdmin, async (req, res): Promise<void> => {
  req.log.info("Export registrations requested (multi-sheet workbook)");

  try {
    await connectMongoDB();

    // Fetch ALL registrations — no event filter so nothing is ever silently excluded.
    // We split into sheets by normalising the event string so minor case/spacing
    // differences ("IntraMUN" vs "IntraMUN 2026", "Policy X" vs "Policy X 2026")
    // are handled gracefully.
    const allRegs = await Registration.find({}).sort({ submittedAt: 1 }).lean();

    const normalise = (s: string) => s.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");

    const intraMUNRegs = allRegs.filter((r) => normalise(r.event ?? "").includes("intramun"));
    const synthesisRegs = allRegs.filter((r) => normalise(r.event ?? "").includes("synthesis"));
    const policyXRegs  = allRegs.filter((r) => normalise(r.event ?? "").includes("policyx"));

    // ── IntraMUN sheet ──────────────────────────────────────────────────────────
    const intraMUNHeaders = [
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

    const intraMUNRows = intraMUNRegs.map((r) => {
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

    const intraMUNColWidths = [
      22, 28, 18, 16, 34, 16, 50,
      24, 26, 26, 26,
      24, 26, 26, 26,
      24, 26, 26, 26,
    ];

    // ── Synthesis sheet ─────────────────────────────────────────────────────────
    const synthesisHeaders = [
      "Submitted At",
      "Full Name",
      "Class & Section",
      "Register Number",
      "College Email ID",
      "Phone Number",
      "Selected Format",
    ];

    const synthesisRows = synthesisRegs.map((r) => ({
      "Submitted At": fmtTimestamp(new Date(r.submittedAt)),
      "Full Name": r.name ?? "",
      "Class & Section": r.classSection ?? "",
      "Register Number": r.rollNumber ?? "",
      "College Email ID": r.email ?? "",
      "Phone Number": r.phone ?? "",
      "Selected Format": r.synthesisFormat
        ? (FORMAT_LABELS[r.synthesisFormat] ?? r.synthesisFormat)
        : "",
    }));

    const synthesisColWidths = [22, 28, 18, 16, 34, 16, 40];

    // ── Policy X sheet ──────────────────────────────────────────────────────────
    const policyXHeaders = [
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

    const policyXRows = policyXRegs.map((r) => ({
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

    const policyXColWidths = [
      22, 28, 18, 16, 34, 16,
      28, 18, 16, 34, 16,
      26, 26,
    ];

    // ── Assemble workbook ───────────────────────────────────────────────────────
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      makeSheet(intraMUNHeaders, intraMUNRows, intraMUNColWidths),
      "IntraMUN",
    );
    XLSX.utils.book_append_sheet(
      workbook,
      makeSheet(synthesisHeaders, synthesisRows, synthesisColWidths),
      "Synthesis",
    );
    XLSX.utils.book_append_sheet(
      workbook,
      makeSheet(policyXHeaders, policyXRows, policyXColWidths),
      "Policy X",
    );

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="DPS-MUNSOC-Registrations.xlsx"');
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
