# SupportPilot — Official WhatsApp AI Agents Setup & Onboarding Guide

This guide walks you through connecting your WhatsApp Business account using Meta's official WhatsApp Business Platform Cloud API and enabling your AI Agents to reply, manage catalogs, and capture customer orders.

---

## 1. Meta Developer Account & App Creation

1. Go to the [Meta for Developers Portal](https://developers.facebook.com/) and log in with your Facebook account.
2. Click **My Apps** > **Create App**.
3. Choose **Other** (or Business) as the use case, click **Next**.
4. Select the **Business** app type, enter your **App Name** (e.g., `SupportPilot Assistant`), and select your Meta Business Account.
5. In your App Dashboard, scroll to **Add products to your app** and click **Set up** on the **WhatsApp** card.

---

## 2. Meta WhatsApp Test Number & Quickstart

Meta automatically provides a sandbox/test phone number for instant development:
1. In the left navigation, go to **WhatsApp** > **API Setup**.
2. Note your:
   - **Phone number ID** (e.g., `104829102948192`)
   - **WhatsApp Business Account ID (WABA ID)**
   - **Temporary access token** (valid for 24 hours for initial testing)
3. Under **Step 1: Select phone numbers**, add your personal WhatsApp number to the "To" field to receive test messages.

---

## 3. Webhook Configuration

Meta needs to forward incoming customer messages to your SupportPilot server:
1. In the left navigation, click **WhatsApp** > **Configuration**.
2. Click **Edit** next to **Webhook**:
   - **Callback URL:** `https://<YOUR_PUBLIC_DOMAIN>/api/whatsapp/webhook`
     *(During local development, use an ngrok or Cloudflare tunnel, e.g. `https://abc-123.ngrok-free.app/api/whatsapp/webhook`)*
   - **Verify Token:** The string matching `META_WEBHOOK_VERIFY_TOKEN` in your `.env` (default in development: `supportpilot_verify_token_2026`).
3. Click **Verify and save**.
4. Under **Webhook fields**, click **Manage** and subscribe to:
   - ✅ `messages` *(required for receiving customer text messages and orders)*

---

## 4. Production Permanent Access Token (System User)

To ensure your WhatsApp agent does not disconnect after 24 hours:
1. Open [Meta Business Manager Settings](https://business.facebook.com/settings).
2. Under **Users** > **System Users**, click **Add**.
3. Set role to **Admin System User**.
4. Click **Generate New Token**:
   - Select your WhatsApp App.
   - Select token expiration: **Never**.
   - Select permissions:
     - `whatsapp_business_management`
     - `whatsapp_business_messaging`
5. Copy the generated permanent token and paste it into `META_SYSTEM_USER_ACCESS_TOKEN` in `.env` (or directly into the agent's connection settings inside the SupportPilot dashboard).

---

## 5. Environment Variables (`.env`)

Add or verify the following placeholders in your `.env`:
```env
# Meta WhatsApp Business Platform
META_APP_ID=your_meta_app_id
META_APP_SECRET=your_meta_app_secret
META_WEBHOOK_VERIFY_TOKEN=supportpilot_verify_token_2026
META_GRAPH_API_VERSION=v21.0
META_SYSTEM_USER_ACCESS_TOKEN=EAAG...your_permanent_token_here

# Existing SupportPilot variables
GEMINI_API_KEY=your_gemini_api_key
MONGODB_URL=your_mongodb_connection_string
NEXTAUTH_SECRET=your_nextauth_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 6. How the WhatsApp AI Workflow Works

1. **Customer Inquiries:** Customer sends a WhatsApp message (e.g., asking for operating hours or product recommendations).
2. **Grounded AI Answers:** Gemini uses the business catalog, prices, business hours, and FAQs. It never hallucinates prices or invents non-existent items.
3. **Order Capture:**
   - When a customer requests items, the agent validates them against the catalog and calculates the total.
   - The agent summarizes the order and prompts: *"Would you like me to place this order? Reply YES to confirm along with your delivery address."*
   - When confirmed, the backend atomically saves the order in MongoDB with a unique order number (`#SP-ORD-...`).
   - Duplicate webhooks are automatically discarded via the idempotency log.
   - The business owner receives an immediate notification alert.
4. **Dashboard Control:**
   - **Agents Fleet:** `/dashboard/whatsapp-agents`
   - **Conversations Inbox:** `/dashboard/whatsapp-agents/inbox`
   - **Orders Management:** `/dashboard/whatsapp-agents/orders`
