"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { AtendimentoDialog } from "@/components/atendimento/atendimento-dialog"
import { ExportButton } from "@/components/shared/export-button"
import { mockAtendimentos } from "@/lib/mock-data"

export function AtendimentoHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const atendimentosAsClientes = mockAtendimentos.map((a) => ({
    id: a.id,
    nome: a.cliente_nome,
    email: "",
    telefone: "",
    empresa: a.tipo,
    status: "atendimento" as const,
    data_criacao: a.data_agendamento,
  }))

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Atendimento</h1>
        <p className="text-muted-foreground">Agende e gerencie seus atendimentos</p>
      </div>
      <div className="flex items-center gap-2">
        <ExportButton data={atendimentosAsClientes} filename="atendimentos" />
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Atendimento
        </Button>
      </div>
      <AtendimentoDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  )
}
