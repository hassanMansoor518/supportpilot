import React, { Suspense } from "react";
import WhatsAppAgentEditor from "@/src/components/whatsapp/WhatsAppAgentEditor";
import { Loader2 } from "lucide-react";

export default function CreateWhatsAppAgentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </div>
      }
    >
      <WhatsAppAgentEditor />
    </Suspense>
  );
}
