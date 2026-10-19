import crypto from "crypto";
import axios from "axios";

export const META_GRAPH_API_VERSION =
  process.env.META_GRAPH_API_VERSION || "v21.0";
const META_BASE_URL = `https://graph.facebook.com/${META_GRAPH_API_VERSION}`;

export interface OutgoingWhatsAppMessageResponse {
  messaging_product: "whatsapp";
  contacts: Array<{ input: string; wa_id: string }>;
  messages: Array<{ id: string }>;
}

export class WhatsAppService {
  /**
   * Verifies the x-hub-signature-256 header sent by Meta webhooks.
   */
  static verifyWebhookSignature(
    rawBody: string,
    signatureHeader: string | null,
    appSecret: string
  ): boolean {
    if (!signatureHeader || !appSecret) {
      return false;
    }

    const [scheme, signature] = signatureHeader.split("=");
    if (scheme !== "sha256" || !signature) {
      return false;
    }

    try {
      const hmac = crypto.createHmac("sha256", appSecret);
      hmac.update(rawBody, "utf-8");
      const expectedSignature = hmac.digest("hex");

      const signatureBuffer = Buffer.from(signature, "hex");
      const expectedBuffer = Buffer.from(expectedSignature, "hex");

      if (signatureBuffer.length !== expectedBuffer.length) {
        return false;
      }

      return crypto.timingSafeEqual(signatureBuffer, expectedBuffer);
    } catch (err) {
      console.error("[WhatsAppService] Error verifying webhook signature:", err);
      return false;
    }
  }

  /**
   * Sends an outbound text message via Meta's WhatsApp Cloud API.
   */
  static async sendTextMessage(params: {
    phoneNumberId: string;
    to: string;
    text: string;
    accessToken?: string;
  }): Promise<OutgoingWhatsAppMessageResponse | null> {
    const { phoneNumberId, to, text, accessToken } = params;
    const token =
      accessToken ||
      process.env.META_SYSTEM_USER_ACCESS_TOKEN ||
      process.env.META_ACCESS_TOKEN;

    if (!token) {
      console.warn(
        `[WhatsAppService] No access token found for phoneNumberId ${phoneNumberId}. Outgoing message skipped.`
      );
      return null;
    }

    // Format destination number (remove non-digits like '+', ' ', '-')
    const cleanTo = to.replace(/\D/g, "");

    const url = `${META_BASE_URL}/${phoneNumberId}/messages`;
    const payload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: cleanTo,
      type: "text",
      text: {
        preview_url: false,
        body: text,
      },
    };

    try {
      const response = await axios.post<OutgoingWhatsAppMessageResponse>(
        url,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 15000,
        }
      );
      return response.data;
    } catch (error: any) {
      console.error(
        `[WhatsAppService] Failed to send message to ${cleanTo}:`,
        error.response?.data || error.message
      );
      throw new Error(
        error.response?.data?.error?.message ||
          "Failed to send WhatsApp message via Meta Cloud API"
      );
    }
  }

  /**
   * Marks a WhatsApp message as read.
   */
  static async markMessageAsRead(params: {
    phoneNumberId: string;
    messageId: string;
    accessToken?: string;
  }): Promise<void> {
    const { phoneNumberId, messageId, accessToken } = params;
    const token =
      accessToken ||
      process.env.META_SYSTEM_USER_ACCESS_TOKEN ||
      process.env.META_ACCESS_TOKEN;

    if (!token) return;

    try {
      await axios.post(
        `${META_BASE_URL}/${phoneNumberId}/messages`,
        {
          messaging_product: "whatsapp",
          status: "read",
          message_id: messageId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 8000,
        }
      );
    } catch (err: any) {
      // Non-fatal, log quietly
      console.warn("[WhatsAppService] Could not mark message as read:", err.message);
    }
  }

  /**
   * Fetches phone number information from Meta to verify connection.
   */
  static async fetchPhoneNumberDetails(
    phoneNumberId: string,
    accessToken?: string
  ): Promise<{ displayPhoneNumber?: string; verifiedName?: string; qualityRating?: string } | null> {
    const token =
      accessToken ||
      process.env.META_SYSTEM_USER_ACCESS_TOKEN ||
      process.env.META_ACCESS_TOKEN;

    if (!token) return null;

    try {
      const res = await axios.get(`${META_BASE_URL}/${phoneNumberId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          fields: "display_phone_number,verified_name,quality_rating,code_verification_status",
        },
        timeout: 10000,
      });

      return {
        displayPhoneNumber: res.data.display_phone_number,
        verifiedName: res.data.verified_name,
        qualityRating: res.data.quality_rating,
      };
    } catch (err: any) {
      console.error("[WhatsAppService] Error fetching phone number info:", err.response?.data || err.message);
      return null;
    }
  }
}
