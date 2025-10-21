"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { PosVenda } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

interface PosVendaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  ticket?: PosVenda | null
}

export function PosVendaDialog({ open, onOpenChange, ticket }: PosVendaDialogProps) {
  const [formData, setFormData] = useState({
    cliente_nome: "",
    venda_id: "",
    tipo: "suporte" as PosVenda["tipo"],
    descricao: "",
  })
  const { toast } = useToast()

  useEffect(() => {
    if (ticket) {
      setFormData({
        cliente_nome: ticket.cliente_nome,
        venda_id: ticket.venda_id,
        tipo: ticket.tipo,
        descricao: ticket.descricao,
      })
    } else {
      setFormData({
        cliente_nome: "",
        venda_id: "",
        tipo: "suporte",
        descricao: "",
      })
    }
  }, [ticket, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: ticket ? "Ticket atualizado" : "Ticket criado",
      description: ticket ? "O ticket foi atualizado com sucesso" : "O ticket foi criado com sucesso",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{ticket ? "Editar Ticket" : "Novo Ticket"}</DialogTitle>
          <DialogDescription>
            {ticket ? "Atualize as informações do ticket" : "Preencha os dados do novo ticket de pós-venda"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cliente_nome">Cliente</Label>
            <Input
              id="cliente_nome"
              value={formData.cliente_nome}
              onChange={(e) => setFormData({ ...formData, cliente_nome: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="venda_id">ID da Venda</Label>
            <Input
              id="venda_id"
              value={formData.venda_id}
              onChange={(e) => setFormData({ ...formData, venda_id: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tipo">Tipo</Label>
            <Select
              value={formData.tipo}
              onValueChange={(value: PosVenda["tipo"]) => setFormData({ ...formData, tipo: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="suporte">Suporte</SelectItem>
                <SelectItem value="feedback">Feedback</SelectItem>
                <SelectItem value="upsell">Upsell</SelectItem>
                <SelectItem value="renovacao">Renovação</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="descricao">Descrição</Label>
            <Textarea
              id="descricao"
              value={formData.descricao}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              rows={4}
              required
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{ticket ? "Atualizar" : "Criar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
