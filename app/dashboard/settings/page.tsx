"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth/auth-provider"
import { getPlanLimits, getPlanName, getPlanPrice } from "@/lib/permissions"
import { PlanBadge } from "@/components/plan/plan-badge"
import { Check, Crown } from "lucide-react"
import type { Plan } from "@/lib/auth"

export default function SettingsPage() {
  const { user } = useAuth()

  if (!user) return null

  const currentLimits = getPlanLimits(user.plan)

  const plans: { plan: Plan; popular?: boolean }[] = [
    { plan: "free" },
    { plan: "pro", popular: true },
    { plan: "enterprise" },
  ]

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">Gerencie sua conta e plano</p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle>Plano Atual</CardTitle>
          <CardDescription>Informações sobre seu plano e limites</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Seu plano</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-2xl font-bold">{getPlanName(user.plan)}</p>
                <PlanBadge plan={user.plan} />
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Valor mensal</p>
              <p className="text-2xl font-bold">{getPlanPrice(user.plan)}</p>
            </div>
          </div>

          <div className="border-t pt-4 space-y-2">
            <p className="font-semibold mb-3">Limites do seu plano:</p>
            <div className="grid gap-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Clientes</span>
                <span className="font-medium">
                  {currentLimits.maxClients === null ? "Ilimitado" : `Até ${currentLimits.maxClients}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Usuários</span>
                <span className="font-medium">Até {currentLimits.maxUsers}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Exportação de relatórios</span>
                <span className="font-medium">{currentLimits.canExport ? "Sim" : "Não"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Dashboard avançado</span>
                <span className="font-medium">{currentLimits.hasAdvancedDashboard ? "Sim" : "Não"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Integrações API</span>
                <span className="font-medium">{currentLimits.hasApiIntegrations ? "Sim" : "Não"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Relatórios automáticos</span>
                <span className="font-medium">{currentLimits.hasAutomatedReports ? "Sim" : "Não"}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Plans */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Planos disponíveis</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map(({ plan, popular }) => {
            const limits = getPlanLimits(plan)
            const isCurrent = user.plan === plan

            return (
              <Card key={plan} className={popular ? "border-primary shadow-lg" : ""}>
                <CardHeader>
                  {popular && (
                    <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-2 w-fit">
                      Mais popular
                    </div>
                  )}
                  <CardTitle>{getPlanName(plan)}</CardTitle>
                  <CardDescription>
                    {plan === "free" && "Para começar"}
                    {plan === "pro" && "Para equipes em crescimento"}
                    {plan === "enterprise" && "Para grandes operações"}
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{getPlanPrice(plan)}</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">
                        {limits.maxClients === null ? "Clientes ilimitados" : `Até ${limits.maxClients} clientes`}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Até {limits.maxUsers} usuários</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Todos os módulos</span>
                    </li>
                    {limits.canExport && (
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">Exportação XLSX/PDF</span>
                      </li>
                    )}
                    {limits.hasAdvancedDashboard && (
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">Dashboard avançado</span>
                      </li>
                    )}
                    {limits.hasApiIntegrations && (
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">Integrações API</span>
                      </li>
                    )}
                    {limits.hasAutomatedReports && (
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">Relatórios automáticos</span>
                      </li>
                    )}
                  </ul>
                  <Button
                    className="w-full"
                    variant={isCurrent ? "outline" : popular ? "default" : "outline"}
                    disabled={isCurrent}
                  >
                    {isCurrent ? (
                      "Plano atual"
                    ) : (
                      <>
                        <Crown className="mr-2 h-4 w-4" />
                        Fazer upgrade
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Account Info */}
      <Card>
        <CardHeader>
          <CardTitle>Informações da conta</CardTitle>
          <CardDescription>Seus dados pessoais</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Nome</p>
            <p className="font-medium">{user.name}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-medium">{user.email}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
