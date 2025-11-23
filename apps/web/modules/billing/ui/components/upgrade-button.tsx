"use client";

import { useOrganization } from "@clerk/nextjs";
import { useAction } from "convex/react";
import { useState } from "react";
import { api } from "@workspace/backend/_generated/api";
import { Button } from "@workspace/ui/components/button";

export const UpgradeButton = () => {
  const { organization } = useOrganization();
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [upgradeStatus, setUpgradeStatus] = useState<string>("");
  
  const upgradeToPro = useAction(api.public.organizations.upgradeToProPlan);

  const handleUpgrade = async () => {
    if (!organization) {
      setUpgradeStatus("No organization found");
      return;
    }

    setIsUpgrading(true);
    setUpgradeStatus("");

    try {
      const result = await upgradeToPro({ organizationId: organization.id });
      
      if (result.success) {
        setUpgradeStatus("Successfully upgraded to Pro! Refreshing...");
        // Force Clerk to reload organization data and then reload page
        await organization.reload();
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setUpgradeStatus(result.reason || "Failed to upgrade");
      }
    } catch (error) {
      setUpgradeStatus("Error upgrading organization");
      console.error("Upgrade error:", error);
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button 
        onClick={handleUpgrade} 
        disabled={isUpgrading}
        className="w-full"
      >
        {isUpgrading ? "Upgrading..." : "Activate Pro Plan"}
      </Button>
      {upgradeStatus && (
        <p className={`text-sm ${upgradeStatus.includes("Successfully") ? "text-green-600" : "text-red-600"}`}>
          {upgradeStatus}
        </p>
      )}
    </div>
  );
};