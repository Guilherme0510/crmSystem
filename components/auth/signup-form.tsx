"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { signup, type Plan } from "@/lib/auth"
import Link from "next/link"

export function SignupForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [plan, setPlan] = useState<Plan>("free")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Validações
    if (!name || !email || !password || !confirmPassword) {
      toast({
        title: "Erro no cadastro",
        description: "Por favor, preencha todos os campos",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    if (password !== confirmPassword) {
      toast({
        title: "Erro no cadastro",
        description: "As senhas não coincidem",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    if (password.length < 6) {
      toast({
        title: "Erro no cadastro",
        description: "A senha deve ter pelo menos 6 caracteres",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    // Mock signup - em produção isso criaria o usuário no Supabase
    setTimeout(() => {
      signup(email, name, plan)
      toast({
        title: "Conta criada com sucesso!",
        description: `Bem-vindo ao VendaFlow, ${name}!`,
      })
      router.push("/dashboard")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Criar conta</CardTitle>
        <CardDescription>Preencha os dados abaixo para começar a usar o VendaFlow</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome completo</Label>
            <Input
              id="name"
              type="text"
              placeholder="João Silva"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar senha</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <div className="space-y-3">
            <Label>Escolha seu plano</Label>
            <RadioGroup value={plan} onValueChange={(value) => setPlan(value as Plan)}>
              <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary/50 transition-colors">
                <RadioGroupItem value="free" id="free" />
                <Label htmlFor="free" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Free</div>
                  <div className="text-sm text-muted-foreground">Até 10 clientes • 1 usuário</div>
                </Label>
                <div className="font-bold">R$ 0</div>
              </div>
              <div className="flex items-center space-x-2 rounded-lg border border-primary p-4 bg-primary/5">
                <RadioGroupItem value="pro" id="pro" />
                <Label htmlFor="pro" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Pro</div>
                  <div className="text-sm text-muted-foreground">Até 500 clientes • 3 usuários</div>
                </Label>
                <div className="font-bold">R$ 97</div>
              </div>
              <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary/50 transition-colors">
                <RadioGroupItem value="enterprise" id="enterprise" />
                <Label htmlFor="enterprise" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Enterprise</div>
                  <div className="text-sm text-muted-foreground">Ilimitado • Recursos avançados</div>
                </Label>
                <div className="font-bold">R$ 297</div>
              </div>
            </RadioGroup>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Criando conta..." : "Criar conta"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Já tem uma conta?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Fazer login
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
