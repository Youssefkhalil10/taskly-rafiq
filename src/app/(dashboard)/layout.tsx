import DashboardTemplate from "@/features/dashboard/templates/DashboardTemplate";
import { userData } from "@/lib/auth/getUserData";

export default async function DashboardLayout({ children }: LayoutProps<"/">) {
  const user = await userData();
  return <DashboardTemplate user={user}>{children}</DashboardTemplate>;
}
