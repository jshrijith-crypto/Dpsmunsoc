import mongoose, { Schema, type Document } from "mongoose";

export interface IRegistration extends Document {
  name: string;
  email: string;
  phone: string;
  college: string;
  event: string;
  experienceLevel: string;
  submittedAt: Date;
}

const RegistrationSchema = new Schema<IRegistration>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    college: { type: String, required: true },
    event: { type: String, required: true },
    experienceLevel: { type: String, required: true },
    submittedAt: { type: Date, default: () => new Date() },
  },
  {
    collection: "registrations",
  }
);

const Registration =
  mongoose.models["Registration"] ??
  mongoose.model<IRegistration>("Registration", RegistrationSchema);

export default Registration;
