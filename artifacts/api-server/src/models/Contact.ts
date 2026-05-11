import mongoose, { Schema, type Document } from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  message: string;
  submittedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    submittedAt: { type: Date, default: () => new Date() },
  },
  {
    collection: "contacts",
  }
);

const Contact =
  mongoose.models["Contact"] ??
  mongoose.model<IContact>("Contact", ContactSchema);

export default Contact;
