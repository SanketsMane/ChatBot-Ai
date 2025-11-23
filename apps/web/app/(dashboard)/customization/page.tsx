import { ProPlanProtect } from "@/modules/billing/ui/components/pro-plan-protect";
import { CustomizationView } from "@/modules/customization/ui/views/customization-view";

const Page = () => {
  return (
    <ProPlanProtect>
      <CustomizationView />
    </ProPlanProtect>
  );
};
 
export default Page;
