import { PosVendaHeader } from "@/components/pos-venda/pos-venda-header"
import { PosVendaList } from "@/components/pos-venda/pos-venda-list"
import { PosVendaStats } from "@/components/pos-venda/pos-venda-stats"

export default function PosVendaPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <PosVendaHeader />
      <PosVendaStats />
      <PosVendaList />
    </div>
  )
}
