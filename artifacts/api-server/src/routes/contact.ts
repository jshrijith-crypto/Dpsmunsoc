import { Router, type IRouter } from "express";
import { SubmitContactBody } from "@workspace/api-zod";
import { connectMongoDB } from "../lib/mongodb";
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
  console.log("[contact] Request received:", JSON.stringify(req.body));
  req.log.info({ body: req.body }, "Contact request received");

  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    console.log("[contact] Validation failed:", parsed.error.errors);
    req.log.warn({ errors: parsed.error.errors }, "Contact validation failed");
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

    console.log("[contact] Contact message saved to MongoDB:", String(saved._id));
    req.log.info({ id: String(saved._id), email: saved.email }, "Contact message saved to MongoDB");

    res.status(201).json({
      success: true,
      message: "Your message has been received. We will get back to you soon!",
    });
  } catch (err) {
    console.error("[contact] Error saving contact:", err);
    req.log.error({ err }, "Failed to save contact to MongoDB");
    res.status(500).json({
      error: "Failed to send message. Please try again.",
    });
  }
});

export default router;
