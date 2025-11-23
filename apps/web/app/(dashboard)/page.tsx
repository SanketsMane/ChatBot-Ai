"use client";

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@workspace/backend/_generated/api";
import { Button } from "@workspace/ui/components/button";
import { KnowledgeBaseDebugger } from "@/modules/debug/ui/components/knowledge-base-debugger";

export default function Page() {
  const addUser = useMutation(api.users.add);

  return (
    <div className="flex flex-col items-center justify-center min-h-svh space-y-6">
      <div className="text-center space-y-4">
        <p>apps/web</p>
        <UserButton />
        <OrganizationSwitcher hidePersonal />
        <Button onClick={() => addUser()}>Add</Button>
      </div>
      
      <div className="w-full max-w-4xl">
        <KnowledgeBaseDebugger />
      </div>
    </div>
  )
}
