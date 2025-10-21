"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Phone, Mail, Building2, MoreVertical, Edit, Trash2, ArrowRight } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockClientes, type Cliente } from "@/lib/mock-data"
import { ClienteDialog } from "@/components/shared/cliente-dialog"
import { useToast } from "@/hooks/use-toast"

export function ProspeccaoList() {
  const [clientes, setClientes] = useState<Cliente[]>(
    mockClientes.filter((c) => c.status === "prospeccao" || c.status === "proposta"),
  )
  const [searchTerm, setSearchTerm] = useState("")
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredClientes = clientes.filter(
    (cliente) =>
      cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleEdit = (cliente: Cliente) => {
    setEditingCliente(cliente)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setClientes(clientes.filter((c) => c.id !== id))
    toast({
      title: "Lead removido",
      description: "O lead foi removido com sucesso",
    })
  }

  const handleMoveToAtendimento = (id: string) => {
    setClientes(clientes.map((c) => (c.id === id ? { ...c, status: "atendimento" as const } : c)))
    toast({
      title: "Lead movido",
      description: "O lead foi movido para Atendimento",
    })
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingCliente(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome, empresa ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClientes.map((cliente) => (
          <Card key={cliente.id}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base">{cliente.nome}</CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {cliente.status === "prospeccao" ? "Prospecção" : "Proposta"}
                </Badge>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleEdit(cliente)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleMoveToAtendimento(cliente.id)}>
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Mover para Atendimento
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDelete(cliente.id)} className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Remover
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>{cliente.empresa}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{cliente.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{cliente.telefone}</span>
              </div>
              {cliente.valor_potencial && (
                <div className="pt-2">
                  <p className="text-sm font-medium">
                    Valor Potencial: R$ {cliente.valor_potencial.toLocaleString("pt-BR")}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClientes.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">Nenhum lead encontrado</p>
          </CardContent>
        </Card>
      )}

      <ClienteDialog
        open={isDialogOpen}
        onOpenChange={handleDialogClose}
        cliente={editingCliente}
        status="prospeccao"
      />
    </div>
  )
}
