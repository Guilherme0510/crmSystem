"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ClienteDialog } from "@/components/shared/cliente-dialog"
import { ExportButton } from "@/components/shared/export-button"
import { mockClientes } from "@/lib/mock-data"

export function ProspeccaoHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const prospeccaoClientes = mockClientes.filter((c) => c.status === "prospeccao" || c.status === "proposta")

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Prospecção</h1>
        <p className="text-muted-foreground">Gerencie seus leads e novos contatos</p>
      </div>
      <div className="flex items-center gap-2">
        <ExportButton data={prospeccaoClientes} filename="prospeccao" />
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Lead
        </Button>
      </div>
      <ClienteDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} status="prospeccao" />
    </div>
  )
}
