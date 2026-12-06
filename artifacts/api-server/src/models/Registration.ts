import mongoose, { Schema, type Document } from "mongoose";

export interface IParticipant {
  name: string;
  classSection: string;
  rollNumber: string;
  email: string;
  phone: string;
}

export interface IPortfolioPref {
  committee: string;
  portfolios: string[];
}

export interface IRegistration extends Document {
  name: string;
  email: string;
  phone: string;
  college?: string;
  event: string;
  experienceLevel?: string;
  emailId?: string;
  age?: number;
  institutionCategory?: string;
  accommodation?: "Yes" | "No";
  submittedAt: Date;

  conference?: string;
  classSection?: string;
  rollNumber?: string;

  munExperience?: string;
  committeePreferences?: string[];
  portfolioPreferences?: IPortfolioPref[];

  synthesisFormat?: string;
  teammate?: IParticipant;

  participant2?: IParticipant;
  institutionPreference?: string;
  institutionPreference1?: string;
  institutionPreference2?: string;
}

const ParticipantSchema = new Schema<IParticipant>(
  {
    name: { type: String },
    classSection: { type: String },
    rollNumber: { type: String },
    email: { type: String },
    phone: { type: String },
  },
  { _id: false }
);

const PortfolioPrefSchema = new Schema<IPortfolioPref>(
  {
    committee: { type: String },
    portfolios: { type: [String] },
  },
  { _id: false }
);

const RegistrationSchema = new Schema<IRegistration>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    college: { type: String },
    event: { type: String, required: true },
    experienceLevel: { type: String },
    emailId: { type: String },
    age: { type: Number },
    institutionCategory: { type: String },
    accommodation: { type: String, enum: ["Yes", "No"] },
    submittedAt: { type: Date, default: () => new Date() },

    conference: { type: String },
    classSection: { type: String },
    rollNumber: { type: String },

    munExperience: { type: String },
    committeePreferences: { type: [String] },
    portfolioPreferences: { type: [PortfolioPrefSchema] },

    synthesisFormat: { type: String },
    teammate: { type: ParticipantSchema },

    participant2: { type: ParticipantSchema },
    institutionPreference: { type: String },
    institutionPreference1: { type: String },
    institutionPreference2: { type: String },
  },
  {
    collection: "registrations",
  }
);

const Registration =
  mongoose.models["Registration"] ??
  mongoose.model<IRegistration>("Registration", RegistrationSchema);

export default Registration;
