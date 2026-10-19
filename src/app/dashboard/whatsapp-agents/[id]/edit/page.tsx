import React, { Suspense } from "react";
import WhatsAppAgentEditor from "@/src/components/whatsapp/WhatsAppAgentEditor";
import { Loader2 } from "lucide-react";

export default async function EditWhatsAppAgentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </div>
      }
    >
      <WhatsAppAgentEditor agentId={id} />
    </Suspense>
  );
}
