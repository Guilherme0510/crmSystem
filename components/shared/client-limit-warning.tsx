"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth/auth-provider"
import { getPlanLimits } from "@/lib/permissions"

interface ClientLimitWarningProps {
  currentCount: number
}

export function ClientLimitWarning({ currentCount }: ClientLimitWarningProps) {
  const { user } = useAuth()

  if (!user) return null

  const limits = getPlanLimits(user.plan)
  const maxClients = limits.maxClients

  if (maxClients === null) return null // Unlimited

  const percentage = (currentCount / maxClients) * 100
  const isNearLimit = percentage >= 80
  const isAtLimit = currentCount >= maxClients

  if (!isNearLimit) return null

  return (
    <Alert variant={isAtLimit ? "destructive" : "default"} className="mb-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>{isAtLimit ? "Limite de clientes atingido" : "Próximo ao limite de clientes"}</AlertTitle>
      <AlertDescription className="flex items-center justify-between gap-4">
        <span>
          Você está usando {currentCount} de {maxClients} clientes disponíveis no seu plano.
          {isAtLimit && " Faça upgrade para adicionar mais clientes."}
        </span>
        <Button size="sm" variant={isAtLimit ? "default" : "outline"} asChild>
          <Link href="/dashboard/settings">Ver planos</Link>
        </Button>
      </AlertDescription>
    </Alert>
  )
}
