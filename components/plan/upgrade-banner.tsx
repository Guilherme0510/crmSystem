import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Crown } from "lucide-react"
import Link from "next/link"

interface UpgradeBannerProps {
  feature: string
  requiredPlan: "pro" | "enterprise"
}

export function UpgradeBanner({ feature, requiredPlan }: UpgradeBannerProps) {
  return (
    <Alert className="border-primary/50 bg-primary/5">
      <Crown className="h-4 w-4 text-primary" />
      <AlertTitle>Recurso Premium</AlertTitle>
      <AlertDescription className="flex items-center justify-between gap-4">
        <span>
          {feature} está disponível apenas no plano {requiredPlan === "pro" ? "Pro" : "Enterprise"}. Faça upgrade para
          desbloquear este recurso.
        </span>
        <Button size="sm" asChild>
          <Link href="/dashboard/settings">Fazer upgrade</Link>
        </Button>
      </AlertDescription>
    </Alert>
  )
}
