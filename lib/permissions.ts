import type { Plan } from "./auth"

export interface PlanLimits {
  maxClients: number | null // null = unlimited
  maxUsers: number
  canExport: boolean
  hasAdvancedDashboard: boolean
  hasApiIntegrations: boolean
  hasAutomatedReports: boolean
}

export const PLAN_LIMITS: Record<Plan, PlanLimits> = {
  free: {
    maxClients: 10,
    maxUsers: 1,
    canExport: false,
    hasAdvancedDashboard: false,
    hasApiIntegrations: false,
    hasAutomatedReports: false,
  },
  pro: {
    maxClients: 500,
    maxUsers: 3,
    canExport: true,
    hasAdvancedDashboard: false,
    hasApiIntegrations: false,
    hasAutomatedReports: false,
  },
  enterprise: {
    maxClients: null, // unlimited
    maxUsers: 999, // effectively unlimited
    canExport: true,
    hasAdvancedDashboard: true,
    hasApiIntegrations: true,
    hasAutomatedReports: true,
  },
}

export function getPlanLimits(plan: Plan): PlanLimits {
  return PLAN_LIMITS[plan]
}

export function canAccessFeature(plan: Plan, feature: keyof PlanLimits): boolean {
  const limits = getPlanLimits(plan)
  return Boolean(limits[feature])
}

export function getPlanName(plan: Plan): string {
  const names: Record<Plan, string> = {
    free: "Free",
    pro: "Pro",
    enterprise: "Enterprise",
  }
  return names[plan]
}

export function getPlanPrice(plan: Plan): string {
  const prices: Record<Plan, string> = {
    free: "R$ 0",
    pro: "R$ 97",
    enterprise: "R$ 297",
  }
  return prices[plan]
}
