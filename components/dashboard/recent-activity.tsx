import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    client: "João Silva",
    action: "Nova proposta enviada",
    value: "R$ 15.000",
    time: "Há 2 horas",
    status: "pending",
  },
  {
    id: 2,
    client: "Maria Santos",
    action: "Venda concluída",
    value: "R$ 8.500",
    time: "Há 4 horas",
    status: "success",
  },
  {
    id: 3,
    client: "Pedro Costa",
    action: "Atendimento agendado",
    value: "-",
    time: "Há 6 horas",
    status: "info",
  },
  {
    id: 4,
    client: "Ana Oliveira",
    action: "Proposta aceita",
    value: "R$ 22.000",
    time: "Há 1 dia",
    status: "success",
  },
  {
    id: 5,
    client: "Carlos Mendes",
    action: "Follow-up necessário",
    value: "-",
    time: "Há 1 dia",
    status: "warning",
  },
]

const statusConfig = {
  pending: { label: "Pendente", variant: "secondary" as const },
  success: { label: "Concluído", variant: "default" as const },
  info: { label: "Agendado", variant: "outline" as const },
  warning: { label: "Atenção", variant: "destructive" as const },
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividades Recentes</CardTitle>
        <CardDescription>Últimas interações com clientes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback>
                  {activity.client
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{activity.client}</p>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
              </div>
              <div className="flex items-center gap-2">
                {activity.value !== "-" && <span className="text-sm font-medium">{activity.value}</span>}
                <Badge variant={statusConfig[activity.status].variant}>{statusConfig[activity.status].label}</Badge>
              </div>
              <div className="text-sm text-muted-foreground">{activity.time}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
