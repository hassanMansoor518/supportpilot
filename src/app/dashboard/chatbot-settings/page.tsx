"use client";

import ChatbotSettings from "@/src/components/ChatbotSettings";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

function ChatbotSettingsWrapper() {
  const { data: session, status } = useSession();
  const searchParams = useSearchParams();
  const botId = searchParams.get("id");

  if (status === "loading") {
    return (
      <div className="p-8 flex items-center justify-center min-h-[300px]">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
          <span>Loading settings...</span>
        </div>
      </div>
    );
  }

  if (!session?.user?.id) return null;

  return <ChatbotSettings ownerId={session.user.id} botId={botId} />;
}

export default function ChatbotSettingsPage() {
  return (
    <Suspense fallback={<div className="p-8 flex items-center justify-center min-h-[300px]"><Loader2 className="w-5 h-5 animate-spin text-indigo-600" /></div>}>
      <ChatbotSettingsWrapper />
    </Suspense>
  );
}
