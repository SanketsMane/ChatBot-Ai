import { ProPlanProtect } from "@/modules/billing/ui/components/pro-plan-protect";
import { FilesView } from "@/modules/files/ui/views/files-view";

const Page = () => {
  return (
    <ProPlanProtect>
      <FilesView />
    </ProPlanProtect>
  );
};
 
export default Page;
