import mongoose, { Document, Schema } from "mongoose";

export interface IBusinessHours {
  open: string;
  close: string;
  closed: boolean;
}

export interface IWhatsAppAgent extends Document {
  ownerId: string;
  agentName: string;
  description?: string;
  businessName: string;
  supportEmail: string;
  supportPhone?: string;
  industry?: string;
  timezone: string;
  businessHours: Record<string, IBusinessHours>;
  greetingMessage: string;
  fallbackMessage: string;
  systemInstructions?: string;
  aiModel: string;
  temperature: number;
  orderCollectionEnabled: boolean;
  status: "active" | "inactive" | "draft";

  // WhatsApp Meta Cloud API Configuration
  phoneNumber?: string;
  phoneNumberId?: string;
  wabaId?: string;
  accessToken?: string;
  webhookSecret?: string;
  connectionStatus: "disconnected" | "connecting" | "connected" | "error";
  lastConnectedAt?: Date;
  lastError?: string;

  createdAt: Date;
  updatedAt: Date;
}

const businessHourSchema = new Schema(
  {
    open: { type: String, default: "09:00" },
    close: { type: String, default: "18:00" },
    closed: { type: Boolean, default: false },
  },
  { _id: false }
);

const whatsappAgentSchema = new Schema<IWhatsAppAgent>(
  {
    ownerId: { type: String, required: true },
    agentName: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    businessName: { type: String, required: true, trim: true },
    supportEmail: { type: String, required: true, trim: true },
    supportPhone: { type: String, default: "" },
    industry: { type: String, default: "General Business" },
    timezone: { type: String, default: "UTC" },
    businessHours: {
      type: Map,
      of: businessHourSchema,
      default: () => ({
        monday: { open: "09:00", close: "18:00", closed: false },
        tuesday: { open: "09:00", close: "18:00", closed: false },
        wednesday: { open: "09:00", close: "18:00", closed: false },
        thursday: { open: "09:00", close: "18:00", closed: false },
        friday: { open: "09:00", close: "18:00", closed: false },
        saturday: { open: "10:00", close: "16:00", closed: false },
        sunday: { open: "10:00", close: "14:00", closed: true },
      }),
    },
    greetingMessage: {
      type: String,
      default: "Hello! Welcome to our WhatsApp service. How can we assist you today?",
    },
    fallbackMessage: {
      type: String,
      default: "I'm sorry, I couldn't find that information. A member of our team will get back to you shortly.",
    },
    systemInstructions: {
      type: String,
      default: "Be polite, helpful, and concise. Only recommend products and prices from the business catalog.",
    },
    aiModel: { type: String, default: "gemini-3.1-flash-lite" },
    temperature: { type: Number, default: 0.3 },
    orderCollectionEnabled: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["active", "inactive", "draft"],
      default: "draft",
    },

    // Meta WhatsApp Cloud API credentials
    phoneNumber: { type: String, default: "" },
    phoneNumberId: { type: String, default: "" },
    wabaId: { type: String, default: "" },
    accessToken: { type: String, default: "" },
    webhookSecret: { type: String, default: "" },
    connectionStatus: {
      type: String,
      enum: ["disconnected", "connecting", "connected", "error"],
      default: "disconnected",
    },
    lastConnectedAt: { type: Date },
    lastError: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

whatsappAgentSchema.index({ ownerId: 1 });
whatsappAgentSchema.index({ phoneNumberId: 1 });
whatsappAgentSchema.index({ status: 1 });

const WhatsAppAgent =
  mongoose.models.WhatsAppAgent ||
  mongoose.model<IWhatsAppAgent>("WhatsAppAgent", whatsappAgentSchema);

export default WhatsAppAgent;
