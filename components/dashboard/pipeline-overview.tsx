"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie, PieChart, Cell } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const pipelineData = [
  { name: "Prospecção", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Atendimento", value: 25, color: "hsl(var(--chart-2))" },
  { name: "Proposta", value: 20, color: "hsl(var(--chart-3))" },
  { name: "Negociação", value: 15, color: "hsl(var(--chart-4))" },
  { name: "Fechamento", value: 5, color: "hsl(var(--chart-5))" },
]

const chartConfig = {
  value: {
    label: "Clientes",
  },
}

export function PipelineOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline de Vendas</CardTitle>
        <CardDescription>Distribuição de clientes por etapa</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Pie data={pipelineData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
              {pipelineData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {pipelineData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-muted-foreground">
                {item.name}: {item.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
