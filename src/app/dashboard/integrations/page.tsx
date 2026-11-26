"use client";

import IntegrationsContent from "@/src/components/IntegrationsContent";
import { useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";

export default function IntegrationsPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="p-8 flex items-center justify-center min-h-[300px]">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
          <span>Loading integrations...</span>
        </div>
      </div>
    );
  }

  if (!session?.user?.id) return null;

  return <IntegrationsContent ownerId={session.user.id} />;
}
