"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { LayoutDashboard, Users, Phone, FileText, ShoppingCart, Headphones, LogOut, Settings } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { PlanBadge } from "@/components/plan/plan-badge"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Prospecção",
    icon: Users,
    href: "/dashboard/prospeccao",
  },
  {
    title: "Atendimento",
    icon: Phone,
    href: "/dashboard/atendimento",
  },
  {
    title: "Propostas",
    icon: FileText,
    href: "/dashboard/propostas",
  },
  {
    title: "Vendas",
    icon: ShoppingCart,
    href: "/dashboard/vendas",
  },
  {
    title: "Pós-venda",
    icon: Headphones,
    href: "/dashboard/pos-venda",
  },
  {
    title: "Configurações",
    icon: Settings,
    href: "/dashboard/settings",
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LayoutDashboard className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">VendaFlow</p>
            <p className="text-xs text-muted-foreground">Gestão de Vendas</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="mb-3 space-y-1">
          <div className="flex items-center justify-between">
            <p className="font-medium text-sm">{user?.name}</p>
            {user && <PlanBadge plan={user.plan} />}
          </div>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
        <Button variant="outline" size="sm" onClick={logout} className="w-full bg-transparent">
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
