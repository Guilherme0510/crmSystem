import { ProspeccaoList } from "@/components/prospeccao/prospeccao-list"
import { ProspeccaoHeader } from "@/components/prospeccao/prospeccao-header"
import { ClientLimitWarning } from "@/components/shared/client-limit-warning"
import { mockClientes } from "@/lib/mock-data"

export default function ProspeccaoPage() {
  const totalClients = mockClientes.length

  return (
    <div className="flex flex-col gap-6 p-6">
      <ProspeccaoHeader />
      <ClientLimitWarning currentCount={totalClients} />
      <ProspeccaoList />
    </div>
  )
}
