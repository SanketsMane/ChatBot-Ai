"use client";

import { ReactNode } from "react";
import { useOrganizationPlan } from "../../hooks/use-organization-plan";
import { PremiumFeatureOverlay } from "./premium-feature-overlay";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

export const ProPlanProtect = ({ children, fallback }: Props) => {
  const { isPro, isLoading } = useOrganizationPlan();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (!isPro) {
    return fallback || <PremiumFeatureOverlay>{children}</PremiumFeatureOverlay>;
  }
  
  return <>{children}</>;
};