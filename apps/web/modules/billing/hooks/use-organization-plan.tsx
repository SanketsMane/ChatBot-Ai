"use client";

import { useOrganization } from "@clerk/nextjs";

export const useOrganizationPlan = () => {
  const { organization } = useOrganization();
  
  const plan = organization?.publicMetadata?.plan as string;
  const isPro = plan === "pro";
  
  return {
    plan,
    isPro,
    isLoading: !organization,
  };
};