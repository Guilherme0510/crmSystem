"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Calendar, DollarSign, MoreVertical, Edit, Trash2, CheckCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockVendas, type Venda } from "@/lib/mock-data"
import { VendaDialog } from "@/components/vendas/venda-dialog"
import { useToast } from "@/hooks/use-toast"

const statusConfig = {
  em_andamento: { label: "Em Andamento", variant: "secondary" as const },
  concluida: { label: "Concluída", variant: "default" as const },
  cancelada: { label: "Cancelada", variant: "destructive" as const },
}

export function VendasList() {
  const [vendas, setVendas] = useState<Venda[]>([
    ...mockVendas,
    {
      id: "2",
      cliente_id: "3",
      cliente_nome: "Pedro Costa",
      proposta_id: "4",
      valor: 12000,
      status: "em_andamento",
      data_venda: "2024-01-22",
    },
    {
      id: "3",
      cliente_id: "1",
      cliente_nome: "João Silva",
      proposta_id: "1",
      valor: 15000,
      status: "em_andamento",
      data_venda: "2024-01-23",
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")
  const [editingVenda, setEditingVenda] = useState<Venda | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("todas")
  const { toast } = useToast()

  const filteredVendas = vendas.filter((venda) => {
    const matchesSearch = venda.cliente_nome.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "todas") return matchesSearch
    return matchesSearch && venda.status === activeTab
  })

  const handleEdit = (venda: Venda) => {
    setEditingVenda(venda)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setVendas(vendas.filter((v) => v.id !== id))
    toast({
      title: "Venda removida",
      description: "A venda foi removida com sucesso",
    })
  }

  const handleComplete = (id: string) => {
    setVendas(
      vendas.map((v) =>
        v.id === id
          ? { ...v, status: "concluida" as const, data_conclusao: new Date().toISOString().split("T")[0] }
          : v,
      ),
    )
    toast({
      title: "Venda concluída",
      description: "A venda foi marcada como concluída",
    })
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingVenda(null)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  const getTabCount = (status: string) => {
    if (status === "todas") return vendas.length
    return vendas.filter((v) => v.status === status).length
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="todas">Todas ({getTabCount("todas")})</TabsTrigger>
          <TabsTrigger value="em_andamento">Em Andamento ({getTabCount("em_andamento")})</TabsTrigger>
          <TabsTrigger value="concluida">Concluídas ({getTabCount("concluida")})</TabsTrigger>
          <TabsTrigger value="cancelada">Canceladas ({getTabCount("cancelada")})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-4">
            {filteredVendas.map((venda) => (
              <Card key={venda.id}>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-base">{venda.cliente_nome}</CardTitle>
                    <p className="text-sm text-muted-foreground">Proposta #{venda.proposta_id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusConfig[venda.status].variant}>{statusConfig[venda.status].label}</Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(venda)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        {venda.status === "em_andamento" && (
                          <DropdownMenuItem onClick={() => handleComplete(venda.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Marcar como Concluída
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => handleDelete(venda.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Remover
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-lg font-semibold">R$ {venda.valor.toLocaleString("pt-BR")}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Venda: {formatDate(venda.data_venda)}</span>
                    </div>
                  </div>
                  {venda.data_conclusao && (
                    <p className="text-sm text-muted-foreground">Concluída em: {formatDate(venda.data_conclusao)}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredVendas.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">Nenhuma venda encontrada</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      <VendaDialog open={isDialogOpen} onOpenChange={handleDialogClose} venda={editingVenda} />
    </div>
  )
}
