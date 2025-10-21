export type Plan = "free" | "pro" | "enterprise"

export interface User {
  email: string
  name: string
  plan: Plan
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null

  const userStr = localStorage.getItem("crm_user")
  if (!userStr) return null

  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function signup(email: string, name: string, plan: Plan): User {
  const user: User = { email, name, plan }
  localStorage.setItem("crm_user", JSON.stringify(user))
  return user
}

export function login(email: string): User {
  // Mock login - in production this would validate credentials
  const user: User = { email, name: email.split("@")[0], plan: "free" }
  localStorage.setItem("crm_user", JSON.stringify(user))
  return user
}

export function logout() {
  localStorage.removeItem("crm_user")
}
