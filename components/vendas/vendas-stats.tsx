import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, ShoppingCart, Target } from "lucide-react"

const stats = [
  {
    title: "Vendas do Mês",
    value: "R$ 67.000",
    change: "+18.2%",
    icon: DollarSign,
  },
  {
    title: "Total de Vendas",
    value: "12",
    change: "+3",
    icon: ShoppingCart,
  },
  {
    title: "Ticket Médio",
    value: "R$ 5.583",
    change: "+12.5%",
    icon: TrendingUp,
  },
  {
    title: "Meta do Mês",
    value: "84%",
    change: "R$ 80.000",
    icon: Target,
  },
]

export function VendasStats() {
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
