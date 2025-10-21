"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Calendar, DollarSign, MoreVertical, Edit, Trash2, Send, CheckCircle, XCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockPropostas, type Proposta } from "@/lib/mock-data"
import { PropostaDialog } from "@/components/propostas/proposta-dialog"
import { useToast } from "@/hooks/use-toast"

const statusConfig = {
  rascunho: { label: "Rascunho", variant: "secondary" as const },
  enviada: { label: "Enviada", variant: "default" as const },
  aceita: { label: "Aceita", variant: "default" as const },
  recusada: { label: "Recusada", variant: "destructive" as const },
}

export function PropostasList() {
  const [propostas, setPropostas] = useState<Proposta[]>([
    ...mockPropostas,
    {
      id: "2",
      cliente_id: "4",
      cliente_nome: "Ana Oliveira",
      titulo: "Consultoria em Vendas",
      valor: 20000,
      status: "rascunho",
      data_criacao: "2024-01-23",
      data_validade: "2024-02-23",
      descricao: "Proposta de consultoria para otimização do processo de vendas",
    },
    {
      id: "3",
      cliente_id: "5",
      cliente_nome: "Carlos Mendes",
      titulo: "Treinamento de Equipe",
      valor: 18000,
      status: "aceita",
      data_criacao: "2024-01-21",
      data_validade: "2024-02-21",
      descricao: "Programa de treinamento para equipe comercial",
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")
  const [editingProposta, setEditingProposta] = useState<Proposta | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("todas")
  const { toast } = useToast()

  const filteredPropostas = propostas.filter((proposta) => {
    const matchesSearch =
      proposta.cliente_nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proposta.titulo.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "todas") return matchesSearch
    return matchesSearch && proposta.status === activeTab
  })

  const handleEdit = (proposta: Proposta) => {
    setEditingProposta(proposta)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setPropostas(propostas.filter((p) => p.id !== id))
    toast({
      title: "Proposta removida",
      description: "A proposta foi removida com sucesso",
    })
  }

  const handleSend = (id: string) => {
    setPropostas(propostas.map((p) => (p.id === id ? { ...p, status: "enviada" as const } : p)))
    toast({
      title: "Proposta enviada",
      description: "A proposta foi enviada ao cliente",
    })
  }

  const handleAccept = (id: string) => {
    setPropostas(propostas.map((p) => (p.id === id ? { ...p, status: "aceita" as const } : p)))
    toast({
      title: "Proposta aceita",
      description: "A proposta foi marcada como aceita",
    })
  }

  const handleReject = (id: string) => {
    setPropostas(propostas.map((p) => (p.id === id ? { ...p, status: "recusada" as const } : p)))
    toast({
      title: "Proposta recusada",
      description: "A proposta foi marcada como recusada",
    })
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingProposta(null)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  const getTabCount = (status: string) => {
    if (status === "todas") return propostas.length
    return propostas.filter((p) => p.status === status).length
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente ou título..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="todas">Todas ({getTabCount("todas")})</TabsTrigger>
          <TabsTrigger value="rascunho">Rascunho ({getTabCount("rascunho")})</TabsTrigger>
          <TabsTrigger value="enviada">Enviadas ({getTabCount("enviada")})</TabsTrigger>
          <TabsTrigger value="aceita">Aceitas ({getTabCount("aceita")})</TabsTrigger>
          <TabsTrigger value="recusada">Recusadas ({getTabCount("recusada")})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredPropostas.map((proposta) => (
              <Card key={proposta.id}>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-base">{proposta.titulo}</CardTitle>
                    <p className="text-sm text-muted-foreground">{proposta.cliente_nome}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusConfig[proposta.status].variant}>{statusConfig[proposta.status].label}</Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(proposta)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        {proposta.status === "rascunho" && (
                          <DropdownMenuItem onClick={() => handleSend(proposta.id)}>
                            <Send className="mr-2 h-4 w-4" />
                            Enviar
                          </DropdownMenuItem>
                        )}
                        {proposta.status === "enviada" && (
                          <>
                            <DropdownMenuItem onClick={() => handleAccept(proposta.id)}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Marcar como Aceita
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleReject(proposta.id)}>
                              <XCircle className="mr-2 h-4 w-4" />
                              Marcar como Recusada
                            </DropdownMenuItem>
                          </>
                        )}
                        <DropdownMenuItem onClick={() => handleDelete(proposta.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Remover
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{proposta.descricao}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold">R$ {proposta.valor.toLocaleString("pt-BR")}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Válida até {formatDate(proposta.data_validade)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPropostas.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">Nenhuma proposta encontrada</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      <PropostaDialog open={isDialogOpen} onOpenChange={handleDialogClose} proposta={editingProposta} />
    </div>
  )
}
