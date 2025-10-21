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
import type { Atendimento } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

interface AtendimentoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  atendimento?: Atendimento | null
}

export function AtendimentoDialog({ open, onOpenChange, atendimento }: AtendimentoDialogProps) {
  const [formData, setFormData] = useState({
    cliente_nome: "",
    tipo: "reuniao" as Atendimento["tipo"],
    assunto: "",
    descricao: "",
    data_agendamento: "",
  })
  const { toast } = useToast()

  useEffect(() => {
    if (atendimento) {
      setFormData({
        cliente_nome: atendimento.cliente_nome,
        tipo: atendimento.tipo,
        assunto: atendimento.assunto,
        descricao: atendimento.descricao,
        data_agendamento: atendimento.data_agendamento.slice(0, 16),
      })
    } else {
      setFormData({
        cliente_nome: "",
        tipo: "reuniao",
        assunto: "",
        descricao: "",
        data_agendamento: "",
      })
    }
  }, [atendimento, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: atendimento ? "Atendimento atualizado" : "Atendimento criado",
      description: atendimento ? "O atendimento foi atualizado com sucesso" : "O atendimento foi criado com sucesso",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{atendimento ? "Editar Atendimento" : "Novo Atendimento"}</DialogTitle>
          <DialogDescription>
            {atendimento ? "Atualize as informações do atendimento" : "Preencha os dados para agendar um atendimento"}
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
            <Label htmlFor="tipo">Tipo</Label>
            <Select
              value={formData.tipo}
              onValueChange={(value: Atendimento["tipo"]) => setFormData({ ...formData, tipo: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ligacao">Ligação</SelectItem>
                <SelectItem value="reuniao">Reunião</SelectItem>
                <SelectItem value="email">E-mail</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="assunto">Assunto</Label>
            <Input
              id="assunto"
              value={formData.assunto}
              onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descricao">Descrição</Label>
            <Textarea
              id="descricao"
              value={formData.descricao}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              rows={3}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="data_agendamento">Data e Hora</Label>
            <Input
              id="data_agendamento"
              type="datetime-local"
              value={formData.data_agendamento}
              onChange={(e) => setFormData({ ...formData, data_agendamento: e.target.value })}
              required
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{atendimento ? "Atualizar" : "Criar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
