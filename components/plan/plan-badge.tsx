import { Badge } from "@/components/ui/badge"
import type { Plan } from "@/lib/auth"
import { getPlanName } from "@/lib/permissions"

interface PlanBadgeProps {
  plan: Plan
}

export function PlanBadge({ plan }: PlanBadgeProps) {
  const variants: Record<Plan, "default" | "secondary" | "outline"> = {
    free: "outline",
    pro: "default",
    enterprise: "secondary",
  }

  return <Badge variant={variants[plan]}>{getPlanName(plan)}</Badge>
}
