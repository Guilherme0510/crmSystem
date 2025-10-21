import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Headphones, MessageSquare, TrendingUp, Clock } from "lucide-react"

const stats = [
  {
    title: "Tickets Abertos",
    value: "8",
    change: "-2 esta semana",
    icon: Headphones,
  },
  {
    title: "Tickets Resolvidos",
    value: "45",
    change: "+12 este mês",
    icon: MessageSquare,
  },
  {
    title: "Tempo Médio",
    value: "2.5h",
    change: "-30min",
    icon: Clock,
  },
  {
    title: "Satisfação",
    value: "94%",
    change: "+3%",
    icon: TrendingUp,
  },
]

export function PosVendaStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
