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
import type { Venda } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

interface VendaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  venda?: Venda | null
}

export function VendaDialog({ open, onOpenChange, venda }: VendaDialogProps) {
  const [formData, setFormData] = useState({
    cliente_nome: "",
    proposta_id: "",
    valor: "",
    data_venda: "",
  })
  const { toast } = useToast()

  useEffect(() => {
    if (venda) {
      setFormData({
        cliente_nome: venda.cliente_nome,
        proposta_id: venda.proposta_id,
        valor: venda.valor.toString(),
        data_venda: venda.data_venda,
      })
    } else {
      setFormData({
        cliente_nome: "",
        proposta_id: "",
        valor: "",
        data_venda: "",
      })
    }
  }, [venda, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: venda ? "Venda atualizada" : "Venda criada",
      description: venda ? "A venda foi atualizada com sucesso" : "A venda foi criada com sucesso",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{venda ? "Editar Venda" : "Nova Venda"}</DialogTitle>
          <DialogDescription>
            {venda ? "Atualize as informações da venda" : "Preencha os dados da nova venda"}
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
            <Label htmlFor="proposta_id">ID da Proposta</Label>
            <Input
              id="proposta_id"
              value={formData.proposta_id}
              onChange={(e) => setFormData({ ...formData, proposta_id: e.target.value })}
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
            <Label htmlFor="data_venda">Data da Venda</Label>
            <Input
              id="data_venda"
              type="date"
              value={formData.data_venda}
              onChange={(e) => setFormData({ ...formData, data_venda: e.target.value })}
              required
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{venda ? "Atualizar" : "Criar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
