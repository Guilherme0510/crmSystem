"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Calendar, MoreVertical, Edit, Trash2, CheckCircle, PlayCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockPosVenda, type PosVenda } from "@/lib/mock-data"
import { PosVendaDialog } from "@/components/pos-venda/pos-venda-dialog"
import { useToast } from "@/hooks/use-toast"

const tipoConfig = {
  suporte: { label: "Suporte", color: "bg-blue-500" },
  feedback: { label: "Feedback", color: "bg-green-500" },
  upsell: { label: "Upsell", color: "bg-purple-500" },
  renovacao: { label: "Renovação", color: "bg-orange-500" },
}

const statusConfig = {
  aberto: { label: "Aberto", variant: "secondary" as const },
  em_andamento: { label: "Em Andamento", variant: "default" as const },
  resolvido: { label: "Resolvido", variant: "outline" as const },
}

export function PosVendaList() {
  const [tickets, setTickets] = useState<PosVenda[]>([
    ...mockPosVenda,
    {
      id: "2",
      venda_id: "2",
      cliente_nome: "Pedro Costa",
      tipo: "suporte",
      descricao: "Solicitação de treinamento adicional para equipe",
      status: "aberto",
      data_criacao: "2024-01-24",
    },
    {
      id: "3",
      venda_id: "3",
      cliente_nome: "João Silva",
      tipo: "feedback",
      descricao: "Cliente solicitou feedback sobre implementação",
      status: "em_andamento",
      data_criacao: "2024-01-23",
    },
    {
      id: "4",
      venda_id: "1",
      cliente_nome: "Maria Santos",
      tipo: "upsell",
      descricao: "Oportunidade de venda de módulo adicional",
      status: "aberto",
      data_criacao: "2024-01-22",
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")
  const [editingTicket, setEditingTicket] = useState<PosVenda | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("todos")
  const { toast } = useToast()

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.cliente_nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.descricao.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "todos") return matchesSearch
    return matchesSearch && ticket.status === activeTab
  })

  const handleEdit = (ticket: PosVenda) => {
    setEditingTicket(ticket)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setTickets(tickets.filter((t) => t.id !== id))
    toast({
      title: "Ticket removido",
      description: "O ticket foi removido com sucesso",
    })
  }

  const handleStartProgress = (id: string) => {
    setTickets(tickets.map((t) => (t.id === id ? { ...t, status: "em_andamento" as const } : t)))
    toast({
      title: "Ticket em andamento",
      description: "O ticket foi movido para em andamento",
    })
  }

  const handleResolve = (id: string) => {
    setTickets(tickets.map((t) => (t.id === id ? { ...t, status: "resolvido" as const } : t)))
    toast({
      title: "Ticket resolvido",
      description: "O ticket foi marcado como resolvido",
    })
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingTicket(null)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  const getTabCount = (status: string) => {
    if (status === "todos") return tickets.length
    return tickets.filter((t) => t.status === status).length
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente ou descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="todos">Todos ({getTabCount("todos")})</TabsTrigger>
          <TabsTrigger value="aberto">Abertos ({getTabCount("aberto")})</TabsTrigger>
          <TabsTrigger value="em_andamento">Em Andamento ({getTabCount("em_andamento")})</TabsTrigger>
          <TabsTrigger value="resolvido">Resolvidos ({getTabCount("resolvido")})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-4">
            {filteredTickets.map((ticket) => (
              <Card key={ticket.id}>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-base">{ticket.cliente_nome}</CardTitle>
                      <div className="flex items-center gap-1">
                        <div className={`h-2 w-2 rounded-full ${tipoConfig[ticket.tipo].color}`} />
                        <span className="text-xs text-muted-foreground">{tipoConfig[ticket.tipo].label}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">Venda #{ticket.venda_id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusConfig[ticket.status].variant}>{statusConfig[ticket.status].label}</Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(ticket)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        {ticket.status === "aberto" && (
                          <DropdownMenuItem onClick={() => handleStartProgress(ticket.id)}>
                            <PlayCircle className="mr-2 h-4 w-4" />
                            Iniciar Atendimento
                          </DropdownMenuItem>
                        )}
                        {ticket.status !== "resolvido" && (
                          <DropdownMenuItem onClick={() => handleResolve(ticket.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Marcar como Resolvido
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => handleDelete(ticket.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Remover
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm">{ticket.descricao}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Criado em {formatDate(ticket.data_criacao)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTickets.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">Nenhum ticket encontrado</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      <PosVendaDialog open={isDialogOpen} onOpenChange={handleDialogClose} ticket={editingTicket} />
    </div>
  )
}
