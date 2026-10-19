import mongoose, { Document, Schema } from "mongoose";

export interface IWhatsAppFaq extends Document {
  agentId: mongoose.Types.ObjectId;
  ownerId: string;
  question: string;
  answer: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

const whatsappFaqSchema = new Schema<IWhatsAppFaq>(
  {
    agentId: {
      type: Schema.Types.ObjectId,
      ref: "WhatsAppAgent",
      required: true,
      index: true,
    },
    ownerId: { type: String, required: true, index: true },
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    category: { type: String, default: "General" },
  },
  {
    timestamps: true,
  }
);

whatsappFaqSchema.index({ agentId: 1 });

const WhatsAppFaq =
  mongoose.models.WhatsAppFaq ||
  mongoose.model<IWhatsAppFaq>("WhatsAppFaq", whatsappFaqSchema);

export default WhatsAppFaq;
