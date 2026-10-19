import mongoose, { Document, Schema } from "mongoose";

export interface IWhatsAppMessage {
  id: string; // Meta wamid or generated ID
  sender: "customer" | "agent" | "system";
  type: "text" | "order" | "interactive";
  content: string;
  timestamp: Date;
  status: "sent" | "delivered" | "read" | "failed";
}

export interface IWhatsAppConversation extends Document {
  agentId: mongoose.Types.ObjectId;
  ownerId: string;
  customerPhone: string;
  customerName: string;
  lastMessage: string;
  lastMessageTimestamp: Date;
  unreadCount: number;
  status: "open" | "resolved" | "pending_order";
  isSimulated?: boolean;
  messages: IWhatsAppMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const whatsappMessageSchema = new Schema<IWhatsAppMessage>(
  {
    id: { type: String, required: true },
    sender: {
      type: String,
      enum: ["customer", "agent", "system"],
      required: true,
    },
    type: {
      type: String,
      enum: ["text", "order", "interactive"],
      default: "text",
    },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["sent", "delivered", "read", "failed"],
      default: "sent",
    },
  },
  { _id: false }
);

const whatsappConversationSchema = new Schema<IWhatsAppConversation>(
  {
    agentId: {
      type: Schema.Types.ObjectId,
      ref: "WhatsAppAgent",
      required: true,
      index: true,
    },
    ownerId: { type: String, required: true, index: true },
    customerPhone: { type: String, required: true, index: true },
    customerName: { type: String, default: "Customer" },
    lastMessage: { type: String, default: "" },
    lastMessageTimestamp: { type: Date, default: Date.now },
    unreadCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["open", "resolved", "pending_order"],
      default: "open",
    },
    isSimulated: { type: Boolean, default: false },
    messages: { type: [whatsappMessageSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

whatsappConversationSchema.index({ agentId: 1, customerPhone: 1 }, { unique: true });
whatsappConversationSchema.index({ agentId: 1, lastMessageTimestamp: -1 });

const WhatsAppConversation =
  mongoose.models.WhatsAppConversation ||
  mongoose.model<IWhatsAppConversation>(
    "WhatsAppConversation",
    whatsappConversationSchema
  );

export default WhatsAppConversation;
