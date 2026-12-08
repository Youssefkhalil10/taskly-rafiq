import DashboardTemplate from "@/features/dashboard/templates/DashboardTemplate";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return <DashboardTemplate>{children}</DashboardTemplate>;
}
