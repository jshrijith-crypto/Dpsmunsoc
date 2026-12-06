import { z } from "zod";

export const FUTURE_MUN_EVENT = "future-mun";
export const FUTURE_MUN_EVENT_LABEL = "Future MUN 2027";
export const FUTURE_MUN_EVENT_IDS = [FUTURE_MUN_EVENT, "Future MUN"] as const;

export const futureMunCommittees = {
  UNSC: "Addressing the Security Vacuum in Lebanon Following the Withdrawal of UNIFIL.",
  UNHRC: "Strengthening the Effectiveness, Independence and Accountability of the Special Procedures of the Human Rights Council.",
  ECOSOC: "Addressing the Global AI Divide Amid Semiconductor Export Controls and Concentrated Chip Supply Chains.",
  AIPPM: "Deliberation on Article 48 and the Scope of Propagation under Article 25(1) of the Constitution of India.",
  UNCSW: "Addressing Institutional and Legal Barriers to Women's Equal Rights to Property and Inheritance.",
  IPP: "",
  IPJ: "",
};

export const futureMunInstitutionCategories = [
  "School (Class 7–12)",
  "College/University (Any UG/PG)",
] as const;

const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max);
const email = z.string().trim().max(254).email("Enter a valid email address.");
const portfolio = requiredText("Portfolio preference", 200);
const preference = z.object({
  committee: z.enum(["UNSC", "UNHRC", "ECOSOC", "AIPPM", "UNCSW", "IPP", "IPJ"], {
    errorMap: () => ({ message: "Select a committee." }),
  }),
  portfolios: z.tuple([portfolio, portfolio, portfolio]),
});

export const futureMunRegistrationSchema = z.object({
  email,
  name: requiredText("Full Name", 100),
  emailId: email,
  phone: z.string().trim().refine((value) => {
    const digits = value.replace(/\D/g, "").length;
    return /^\+?[\d ()-]+$/.test(value) && digits >= 7 && digits <= 15;
  }, "Enter a valid phone number, including a country code if applicable."),
  age: z.number({
    invalid_type_error: "Enter a positive age in years.",
    required_error: "Enter a positive age in years.",
  }).finite("Enter a finite age in years.").positive("Enter a positive age in years."),
  munExperience: requiredText("MUN Experience", 2000),
  institutionCategory: z.enum(futureMunInstitutionCategories, {
    errorMap: () => ({ message: "Select a school or college category." }),
  }),
  college: requiredText("Name of the Institution", 200),
  preferences: z.tuple([preference, preference, preference]),
  accommodation: z.enum(["Yes", "No"], {
    errorMap: () => ({ message: "Select Yes or No." }),
  }),
});

export type FutureMunRegistrationValues = z.infer<typeof futureMunRegistrationSchema>;
