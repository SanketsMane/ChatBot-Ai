import { ProPlanProtect } from "@/modules/billing/ui/components/pro-plan-protect";
import { VapiView } from "@/modules/plugins/ui/views/vapi-view";

const Page = () => {
  return (
    <ProPlanProtect>
      <VapiView />
    </ProPlanProtect>
  );
};
 
export default Page;
