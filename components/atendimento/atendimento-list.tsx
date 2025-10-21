"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Calendar, Clock, MoreVertical, Edit, Trash2, CheckCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockAtendimentos, type Atendimento } from "@/lib/mock-data"
import { AtendimentoDialog } from "@/components/atendimento/atendimento-dialog"
import { useToast } from "@/hooks/use-toast"

const tipoLabels = {
  ligacao: "Ligação",
  reuniao: "Reunião",
  email: "E-mail",
  whatsapp: "WhatsApp",
}

const statusConfig = {
  agendado: { label: "Agendado", variant: "secondary" as const },
  realizado: { label: "Realizado", variant: "default" as const },
  cancelado: { label: "Cancelado", variant: "destructive" as const },
}

export function AtendimentoList() {
  const [atendimentos, setAtendimentos] = useState<Atendimento[]>(mockAtendimentos)
  const [searchTerm, setSearchTerm] = useState("")
  const [editingAtendimento, setEditingAtendimento] = useState<Atendimento | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredAtendimentos = atendimentos.filter(
    (atendimento) =>
      atendimento.cliente_nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      atendimento.assunto.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleEdit = (atendimento: Atendimento) => {
    setEditingAtendimento(atendimento)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setAtendimentos(atendimentos.filter((a) => a.id !== id))
    toast({
      title: "Atendimento removido",
      description: "O atendimento foi removido com sucesso",
    })
  }

  const handleMarkAsCompleted = (id: string) => {
    setAtendimentos(atendimentos.map((a) => (a.id === id ? { ...a, status: "realizado" as const } : a)))
    toast({
      title: "Atendimento concluído",
      description: "O atendimento foi marcado como realizado",
    })
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingAtendimento(null)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente ou assunto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredAtendimentos.map((atendimento) => (
          <Card key={atendimento.id}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base">{atendimento.cliente_nome}</CardTitle>
                <p className="text-sm text-muted-foreground">{atendimento.assunto}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{tipoLabels[atendimento.tipo]}</Badge>
                <Badge variant={statusConfig[atendimento.status].variant}>
                  {statusConfig[atendimento.status].label}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(atendimento)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    {atendimento.status === "agendado" && (
                      <DropdownMenuItem onClick={() => handleMarkAsCompleted(atendimento.id)}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Marcar como Realizado
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => handleDelete(atendimento.id)} className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remover
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">{atendimento.descricao}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(atendimento.data_agendamento)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{formatTime(atendimento.data_agendamento)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAtendimentos.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">Nenhum atendimento encontrado</p>
          </CardContent>
        </Card>
      )}

      <AtendimentoDialog open={isDialogOpen} onOpenChange={handleDialogClose} atendimento={editingAtendimento} />
    </div>
  )
}
