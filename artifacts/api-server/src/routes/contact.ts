import { Router, type IRouter } from "express";
import { SubmitContactBody } from "@workspace/api-zod";
import { connectMongoDB } from "../lib/mongodb";
import { enqueueSheetSubmission } from "../lib/google-sheets-sync/runtime";
import Contact from "../models/Contact";
import { requireAdmin } from "../middleware/requireAdmin";

const router: IRouter = Router();

router.get("/contacts", requireAdmin, async (req, res): Promise<void> => {
  req.log.info("Fetch contacts requested");
  try {
    await connectMongoDB();
    const contacts = await Contact.find().sort({ submittedAt: 1 }).lean();
    res.json({
      contacts: contacts.map((c) => ({
        id: String(c._id),
        name: c.name,
        email: c.email,
        message: c.message,
        submittedAt: c.submittedAt,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch contacts");
    res.status(500).json({ error: "Failed to fetch contacts." });
  }
});

router.post("/contact", async (req, res): Promise<void> => {
  req.log.info("Contact form submission received");

  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn("Contact form validation failed");
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.errors.map((e) => e.message),
    });
    return;
  }

  try {
    await connectMongoDB();

    const contact = new Contact(parsed.data);
    const saved = await contact.save();
    await enqueueSheetSubmission(req, "contacts", saved);

    req.log.info({ id: String(saved._id) }, "Contact form saved successfully");

    res.status(201).json({
      success: true,
      message: "Your message has been received. We will get back to you soon!",
    });
  } catch (err) {
    req.log.error({ errorType: err instanceof Error ? err.name : "unknown" }, "Failed to save contact to MongoDB");
    res.status(500).json({
      error: "Failed to send message. Please try again.",
    });
  }
});

export default router;
