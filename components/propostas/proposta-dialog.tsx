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
import type { Proposta } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

interface PropostaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  proposta?: Proposta | null
}

export function PropostaDialog({ open, onOpenChange, proposta }: PropostaDialogProps) {
  const [formData, setFormData] = useState({
    cliente_nome: "",
    titulo: "",
    valor: "",
    data_validade: "",
    descricao: "",
  })
  const { toast } = useToast()

  useEffect(() => {
    if (proposta) {
      setFormData({
        cliente_nome: proposta.cliente_nome,
        titulo: proposta.titulo,
        valor: proposta.valor.toString(),
        data_validade: proposta.data_validade,
        descricao: proposta.descricao,
      })
    } else {
      setFormData({
        cliente_nome: "",
        titulo: "",
        valor: "",
        data_validade: "",
        descricao: "",
      })
    }
  }, [proposta, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: proposta ? "Proposta atualizada" : "Proposta criada",
      description: proposta ? "A proposta foi atualizada com sucesso" : "A proposta foi criada com sucesso",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{proposta ? "Editar Proposta" : "Nova Proposta"}</DialogTitle>
          <DialogDescription>
            {proposta ? "Atualize as informações da proposta" : "Preencha os dados da nova proposta"}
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
            <Label htmlFor="titulo">Título</Label>
            <Input
              id="titulo"
              value={formData.titulo}
              onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="valor">Valor (R$)</Label>
            <Input
              id="valor"
              type="number"
              value={formData.valor}
              onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="data_validade">Data de Validade</Label>
            <Input
              id="data_validade"
              type="date"
              value={formData.data_validade}
              onChange={(e) => setFormData({ ...formData, data_validade: e.target.value })}
              required
            />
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
            <Button type="submit">{proposta ? "Atualizar" : "Criar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
