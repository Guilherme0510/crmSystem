"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Crown } from "lucide-react"
import Link from "next/link"

export function DashboardHeader() {
  const { user } = useAuth()

  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? "Bom dia" : currentHour < 18 ? "Boa tarde" : "Boa noite"

  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {greeting}, {user?.name}!
        </h1>
        <p className="text-muted-foreground">Aqui está um resumo das suas atividades de vendas</p>
      </div>
      {user && user.plan === "free" && (
        <Button variant="outline" asChild>
          <Link href="/dashboard/settings">
            <Crown className="mr-2 h-4 w-4" />
            Fazer upgrade
          </Link>
        </Button>
      )}
    </div>
  )
}
