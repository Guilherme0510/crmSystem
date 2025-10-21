import { VendasHeader } from "@/components/vendas/vendas-header"
import { VendasList } from "@/components/vendas/vendas-list"
import { VendasStats } from "@/components/vendas/vendas-stats"

export default function VendasPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <VendasHeader />
      <VendasStats />
      <VendasList />
    </div>
  )
}
