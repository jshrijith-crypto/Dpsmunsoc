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

    const registrations = await Registration.find().sort({ submittedAt: 1 }).lean();

    const rows = registrations.map((r, i) => ({
      "#": i + 1,
      "Name": r.name,
      "Email": r.email,
      "Phone": r.phone,
      "College / Institution": r.college,
      "Event": r.event,
      "Experience Level": r.experienceLevel,
      "Submitted At": new Date(r.submittedAt).toLocaleString("en-IN", {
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
      { wch: 16 },
      { wch: 30 },
      { wch: 18 },
      { wch: 18 },
      { wch: 22 },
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
