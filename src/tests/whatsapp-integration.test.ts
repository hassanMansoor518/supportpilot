import crypto from "crypto";
import { WhatsAppService } from "../services/server/whatsapp.service";
import { WhatsAppAgentAiService } from "../services/server/whatsappAgentAi.service";
import { IWhatsAppAgent } from "../model/whatsappAgent.model";

function runTest(name: string, fn: () => boolean | void | Promise<boolean | void>) {
  try {
    const res = fn();
    if (res instanceof Promise) {
      res
        .then(() => console.log(`  ✅ PASS: ${name}`))
        .catch((err) => console.error(`  ❌ FAIL: ${name}\n     ${err.message}`));
    } else {
      console.log(`  ✅ PASS: ${name}`);
    }
  } catch (err: any) {
    console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
  }
}

async function main() {
  console.log("\n==========================================");
  console.log(" SupportPilot WhatsApp AI Agent Unit Tests");
  console.log("==========================================\n");

  // ── TEST SUITE 1: Webhook Signature Verification ──
  console.log("--- 1. Meta Webhook HMAC-SHA256 Signatures ---");
  const secret = "test_meta_app_secret_99812";
  const body = JSON.stringify({ object: "whatsapp_business_account", entry: [] });

  const validHmac = crypto.createHmac("sha256", secret).update(body, "utf-8").digest("hex");
  const validHeader = `sha256=${validHmac}`;

  runTest("Valid signature matches correctly", () => {
    const verified = WhatsAppService.verifyWebhookSignature(body, validHeader, secret);
    if (!verified) throw new Error("Expected valid signature to verify successfully.");
  });

  runTest("Tampered body fails verification", () => {
    const tamperedBody = body + " ";
    const verified = WhatsAppService.verifyWebhookSignature(tamperedBody, validHeader, secret);
    if (verified) throw new Error("Expected tampered payload to fail verification.");
  });

  runTest("Invalid secret fails verification", () => {
    const verified = WhatsAppService.verifyWebhookSignature(body, validHeader, "wrong_secret");
    if (verified) throw new Error("Expected wrong secret to fail verification.");
  });

  runTest("Missing signature header returns false", () => {
    const verified = WhatsAppService.verifyWebhookSignature(body, null, secret);
    if (verified) throw new Error("Expected null header to fail verification.");
  });

  // ── TEST SUITE 2: Business Hours & Schedule Logic ──
  console.log("\n--- 2. Business Operating Hours Engine ---");
  const mockAgentOpen = {
    timezone: "UTC",
    businessHours: {
      monday: { open: "00:00", close: "23:59", closed: false },
      tuesday: { open: "00:00", close: "23:59", closed: false },
      wednesday: { open: "00:00", close: "23:59", closed: false },
      thursday: { open: "00:00", close: "23:59", closed: false },
      friday: { open: "00:00", close: "23:59", closed: false },
      saturday: { open: "00:00", close: "23:59", closed: false },
      sunday: { open: "00:00", close: "23:59", closed: false },
    },
  } as unknown as IWhatsAppAgent;

  runTest("24/7 Schedule reports open", () => {
    const res = WhatsAppAgentAiService.isBusinessOpen(mockAgentOpen);
    if (!res.isOpen) throw new Error("Expected business to be open on 24/7 schedule.");
  });

  const mockAgentClosed = {
    timezone: "UTC",
    businessHours: {
      monday: { open: "09:00", close: "17:00", closed: true },
      tuesday: { open: "09:00", close: "17:00", closed: true },
      wednesday: { open: "09:00", close: "17:00", closed: true },
      thursday: { open: "09:00", close: "17:00", closed: true },
      friday: { open: "09:00", close: "17:00", closed: true },
      saturday: { open: "09:00", close: "17:00", closed: true },
      sunday: { open: "09:00", close: "17:00", closed: true },
    },
  } as unknown as IWhatsAppAgent;

  runTest("Explicitly closed days report closed", () => {
    const res = WhatsAppAgentAiService.isBusinessOpen(mockAgentClosed);
    if (res.isOpen) throw new Error("Expected business to report closed on closed days.");
  });

  console.log("\nAll test suites completed.\n");
}

main().catch(console.error);
