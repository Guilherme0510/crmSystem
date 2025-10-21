"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { VendaDialog } from "@/components/vendas/venda-dialog"
import { ExportButton } from "@/components/shared/export-button"
import { mockVendas } from "@/lib/mock-data"

export function VendasHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const vendasAsClientes = mockVendas.map((v) => ({
    id: v.id,
    nome: v.cliente_nome,
    email: "",
    telefone: "",
    empresa: "",
    status: "venda" as const,
    valor_potencial: v.valor,
    data_criacao: v.data_venda,
  }))

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Vendas</h1>
        <p className="text-muted-foreground">Acompanhe e gerencie suas vendas</p>
      </div>
      <div className="flex items-center gap-2">
        <ExportButton data={vendasAsClientes} filename="vendas" />
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nova Venda
        </Button>
      </div>
      <VendaDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  )
}
