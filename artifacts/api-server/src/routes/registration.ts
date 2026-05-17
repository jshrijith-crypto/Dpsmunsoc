import { Router, type IRouter } from "express";
import { SubmitRegistrationBody } from "@workspace/api-zod";
import { connectMongoDB } from "../lib/mongodb";
import Registration from "../models/Registration";
import { requireAdmin } from "../middleware/requireAdmin";

const router: IRouter = Router();

router.post("/register", async (req, res): Promise<void> => {
  console.log("[register] Request received:", JSON.stringify(req.body));
  req.log.info({ body: req.body }, "Registration request received");

  const parsed = SubmitRegistrationBody.safeParse(req.body);
  if (!parsed.success) {
    console.log("[register] Validation failed:", parsed.error.errors);
    req.log.warn({ errors: parsed.error.errors }, "Registration validation failed");
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.errors.map((e) => e.message),
    });
    return;
  }

  const { name, email, phone, college, event, experienceLevel } = parsed.data;

  try {
    await connectMongoDB();

    const registration = new Registration({
      name,
      email,
      phone,
      college,
      event,
      experienceLevel,
    });

    const saved = await registration.save();
    console.log("[register] Registration saved to MongoDB:", String(saved._id));
    req.log.info({ id: String(saved._id), event: saved.event }, "Registration saved to MongoDB");

    res.status(201).json({
      success: true,
      message: "Registration submitted successfully! We will contact you shortly.",
      id: String(saved._id),
    });
  } catch (err) {
    console.error("[register] Error saving registration:", err);
    req.log.error({ err }, "Failed to save registration to MongoDB");
    res.status(500).json({
      error: "Failed to save registration. Please try again.",
    });
  }
});

router.get("/registrations", requireAdmin, async (_req, res): Promise<void> => {
  try {
    await connectMongoDB();
    const registrations = await Registration.find().sort({ submittedAt: 1 });

    res.json({
      registrations: registrations.map((r) => ({
        id: String(r._id),
        name: r.name,
        email: r.email,
        phone: r.phone,
        college: r.college,
        event: r.event,
        experienceLevel: r.experienceLevel,
        submittedAt: r.submittedAt.toISOString(),
      })),
      total: registrations.length,
    });
  } catch (err) {
    console.error("[registrations] Error fetching registrations:", err);
    res.status(500).json({ error: "Failed to fetch registrations." });
  }
});

export default router;
