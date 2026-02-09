import DashboardShell from "@/components/dashboard/dashboard-shell";
import { mockDashboardData } from "@/lib/mock-data";

export default function DashboardPage() {
  return <DashboardShell data={mockDashboardData} />;
}

