"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { PropostaDialog } from "@/components/propostas/proposta-dialog"
import { ExportButton } from "@/components/shared/export-button"
import { mockPropostas } from "@/lib/mock-data"

export function PropostasHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const propostasAsClientes = mockPropostas.map((p) => ({
    id: p.id,
    nome: p.cliente_nome,
    email: "",
    telefone: "",
    empresa: p.titulo,
    status: "proposta" as const,
    valor_potencial: p.valor,
    data_criacao: p.data_criacao,
  }))

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Propostas</h1>
        <p className="text-muted-foreground">Gerencie suas propostas comerciais</p>
      </div>
      <div className="flex items-center gap-2">
        <ExportButton data={propostasAsClientes} filename="propostas" />
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nova Proposta
        </Button>
      </div>
      <PropostaDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  )
}
