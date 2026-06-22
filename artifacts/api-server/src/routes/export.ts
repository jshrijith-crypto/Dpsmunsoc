import { Router, type IRouter } from "express";
import * as XLSX from "xlsx";
import { connectMongoDB } from "../lib/mongodb";
import Registration from "../models/Registration";
import Contact from "../models/Contact";
import { requireAdmin } from "../middleware/requireAdmin";

const router: IRouter = Router();

router.get("/registrations/export", requireAdmin, async (req, res): Promise<void> => {
  req.log.info("Export registrations requested");

  try {
    await connectMongoDB();

    const filter: Record<string, unknown> = {};
    if (req.query["conference"]) filter["conference"] = req.query["conference"];
    if (req.query["event"]) filter["event"] = req.query["event"];

    const registrations = await Registration.find(filter).sort({ submittedAt: 1 }).lean();

    const rows = registrations.map((r, i) => {
      const conferenceLabel = r.conference ? `${r.conference}` : "";
      const eventLabel = r.event ?? "";
      const formatLabels: Record<string, string> = {
        "devils-advocate": "Devil's Advocate: The Heretic's Defense",
        "ethical-gauntlet": "Ethical Gauntlet",
        "both": "Both",
      };

      // Portfolio prefs per committee slot (up to 3 committees)
      const pp = r.portfolioPreferences ?? [];
      const getPortfolios = (idx: number) => {
        const entry = pp[idx];
        if (!entry) return ["", "", ""];
        const p = entry.portfolios ?? [];
        return [p[0] ?? "", p[1] ?? "", p[2] ?? ""];
      };
      const [c1p1, c1p2, c1p3] = getPortfolios(0);
      const [c2p1, c2p2, c2p3] = getPortfolios(1);
      const [c3p1, c3p2, c3p3] = getPortfolios(2);

      const base: Record<string, string | number> = {
        "#": i + 1,
        "Conference": conferenceLabel,
        "Event": eventLabel,
        "Name": r.name,
        "Email": r.email,
        "Phone": r.phone,
        "Class & Section": r.classSection ?? "",
        "Roll Number": r.rollNumber ?? "",
        "College / Institution": r.college ?? "",
        "Experience Level": r.experienceLevel ?? "",
        "Committee 1": (r.committeePreferences ?? [])[0] ?? "",
        "Comm 1 — Portfolio 1": c1p1,
        "Comm 1 — Portfolio 2": c1p2,
        "Comm 1 — Portfolio 3": c1p3,
        "Committee 2": (r.committeePreferences ?? [])[1] ?? "",
        "Comm 2 — Portfolio 1": c2p1,
        "Comm 2 — Portfolio 2": c2p2,
        "Comm 2 — Portfolio 3": c2p3,
        "Committee 3": (r.committeePreferences ?? [])[2] ?? "",
        "Comm 3 — Portfolio 1": c3p1,
        "Comm 3 — Portfolio 2": c3p2,
        "Comm 3 — Portfolio 3": c3p3,
        "Synthesis Format": r.synthesisFormat ? (formatLabels[r.synthesisFormat] ?? r.synthesisFormat) : "",
        "Teammate Name": r.teammate?.name ?? "",
        "Teammate Class & Section": r.teammate?.classSection ?? "",
        "Teammate Roll Number": r.teammate?.rollNumber ?? "",
        "Teammate Email": r.teammate?.email ?? "",
        "Teammate Phone": r.teammate?.phone ?? "",
        "Participant 2 Name": r.participant2?.name ?? "",
        "Participant 2 Class & Section": r.participant2?.classSection ?? "",
        "Participant 2 Roll Number": r.participant2?.rollNumber ?? "",
        "Participant 2 Email": r.participant2?.email ?? "",
        "Participant 2 Phone": r.participant2?.phone ?? "",
        "Institution Preference": r.institutionPreference ?? "",
        "Submitted At": new Date(r.submittedAt).toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      return base;
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);
    worksheet["!cols"] = [
      { wch: 4 },  { wch: 14 }, { wch: 18 }, { wch: 28 }, { wch: 32 },
      { wch: 16 }, { wch: 16 }, { wch: 14 }, { wch: 28 }, { wch: 16 },
      { wch: 14 }, { wch: 22 }, { wch: 22 }, { wch: 22 },
      { wch: 14 }, { wch: 22 }, { wch: 22 }, { wch: 22 },
      { wch: 14 }, { wch: 22 }, { wch: 22 }, { wch: 22 },
      { wch: 36 }, { wch: 26 }, { wch: 16 }, { wch: 14 }, { wch: 30 }, { wch: 16 },
      { wch: 26 }, { wch: 16 }, { wch: 14 }, { wch: 30 }, { wch: 16 },
      { wch: 26 }, { wch: 22 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="registrations.xlsx"');
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (err) {
    req.log.error({ err }, "Failed to export registrations");
    res.status(500).json({ error: "Failed to export registrations." });
  }
});

router.get("/contacts/export", requireAdmin, async (req, res): Promise<void> => {
  req.log.info("Export contacts requested");

  try {
    await connectMongoDB();

    const contacts = await Contact.find().sort({ submittedAt: 1 }).lean();

    const rows = contacts.map((c, i) => ({
      "#": i + 1,
      "Name": c.name,
      "Email": c.email,
      "Message": c.message,
      "Submitted At": new Date(c.submittedAt).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    worksheet["!cols"] = [
      { wch: 4 },
      { wch: 28 },
      { wch: 32 },
      { wch: 60 },
      { wch: 22 },
    ];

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
