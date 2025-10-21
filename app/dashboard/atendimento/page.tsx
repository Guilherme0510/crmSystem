import { AtendimentoList } from "@/components/atendimento/atendimento-list"
import { AtendimentoHeader } from "@/components/atendimento/atendimento-header"

export default function AtendimentoPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <AtendimentoHeader />
      <AtendimentoList />
    </div>
  )
}
