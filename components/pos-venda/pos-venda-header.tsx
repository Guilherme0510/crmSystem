"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { PosVendaDialog } from "@/components/pos-venda/pos-venda-dialog"
import { ExportButton } from "@/components/shared/export-button"
import { mockPosVenda } from "@/lib/mock-data"

export function PosVendaHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const posVendaAsClientes = mockPosVenda.map((p) => ({
    id: p.id,
    nome: p.cliente_nome,
    email: "",
    telefone: "",
    empresa: p.tipo,
    status: "pos-venda" as const,
    data_criacao: p.data_criacao,
  }))

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pós-venda</h1>
        <p className="text-muted-foreground">Gerencie suporte, feedback e relacionamento pós-venda</p>
      </div>
      <div className="flex items-center gap-2">
        <ExportButton data={posVendaAsClientes} filename="pos-venda" />
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Ticket
        </Button>
      </div>
      <PosVendaDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  )
}
