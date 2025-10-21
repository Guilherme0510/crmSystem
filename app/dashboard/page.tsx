import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import { SalesChart } from "@/components/dashboard/sales-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { PipelineOverview } from "@/components/dashboard/pipeline-overview"
import { ClientLimitWarning } from "@/components/shared/client-limit-warning"
import { mockClientes } from "@/lib/mock-data"

export default function DashboardPage() {
  const totalClients = mockClientes.length

  return (
    <div className="flex flex-col gap-6 p-6">
      <DashboardHeader />
      <ClientLimitWarning currentCount={totalClients} />
      <MetricsCards />
      <div className="grid gap-6 lg:grid-cols-2">
        <SalesChart />
        <PipelineOverview />
      </div>
      <RecentActivity />
    </div>
  )
}
