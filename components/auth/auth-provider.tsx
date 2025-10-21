"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { type User, getUser, logout as logoutUser } from "@/lib/auth"

interface AuthContextType {
  user: User | null
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  logout: () => {},
  isLoading: true,
})

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const currentUser = getUser()
    setUser(currentUser)
    setIsLoading(false)

    const publicRoutes = ["/", "/login", "/signup"]
    const isPublicRoute = publicRoutes.includes(pathname)

    // Redireciona para login se não estiver autenticado e não estiver em rota pública
    if (!currentUser && !isPublicRoute) {
      router.push("/login")
    }
  }, [pathname, router])

  const logout = () => {
    logoutUser()
    setUser(null)
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, logout, isLoading }}>{children}</AuthContext.Provider>
}
