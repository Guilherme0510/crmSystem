import { PropostasHeader } from "@/components/propostas/propostas-header"
import { PropostasList } from "@/components/propostas/propostas-list"

export default function PropostasPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <PropostasHeader />
      <PropostasList />
    </div>
  )
}
