"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, FileText, DollarSign } from "lucide-react"
import { mockClientes, mockPropostas, mockVendas } from "@/lib/mock-data"
import { useAuth } from "@/components/auth/auth-provider"
import { getPlanLimits } from "@/lib/permissions"

export function MetricsCards() {
  const { user } = useAuth()

  const totalClients = mockClientes.length
  const activeProposals = mockPropostas.filter((p) => p.status === "enviada").length
  const completedSales = mockVendas.filter((v) => v.status === "concluida").length
  const totalRevenue = mockVendas.reduce((sum, v) => sum + v.valor, 0)
  const conversionRate = totalClients > 0 ? Math.round((completedSales / totalClients) * 100) : 0

  const limits = user ? getPlanLimits(user.plan) : null
  const clientLimit = limits?.maxClients

  const metrics = [
    {
      title: "Receita Total",
      value: `R$ ${totalRevenue.toLocaleString("pt-BR")}`,
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
    },
    {
      title: "Total de Clientes",
      value: clientLimit ? `${totalClients}/${clientLimit}` : totalClients.toString(),
      change: "+8.2%",
      trend: "up" as const,
      icon: Users,
    },
    {
      title: "Propostas Ativas",
      value: activeProposals.toString(),
      change: "-2.4%",
      trend: "down" as const,
      icon: FileText,
    },
    {
      title: "Taxa de Conversão",
      value: `${conversionRate}%`,
      change: "+5.1%",
      trend: "up" as const,
      icon: TrendingUp,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <metric.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p
              className={`text-xs ${
                metric.trend === "up" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
              }`}
            >
              {metric.change} em relação ao mês anterior
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
