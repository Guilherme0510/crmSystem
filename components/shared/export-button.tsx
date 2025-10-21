"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Download, FileText, Table } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"
import { getPlanLimits } from "@/lib/permissions"
import { useToast } from "@/hooks/use-toast"
import type { Cliente } from "@/lib/mock-data"
import { exportToCSV, exportToPDF } from "@/lib/export-utils"

interface ExportButtonProps {
  data: Cliente[]
  filename: string
}

export function ExportButton({ data, filename }: ExportButtonProps) {
  const { user } = useAuth()
  const { toast } = useToast()

  if (!user) return null

  const canExport = getPlanLimits(user.plan).canExport

  const handleExport = (format: "csv" | "pdf") => {
    if (!canExport) {
      toast({
        title: "Recurso Premium",
        description: "A exportação de relatórios está disponível apenas nos planos Pro e Enterprise.",
        variant: "destructive",
      })
      return
    }

    if (format === "csv") {
      exportToCSV(data, filename)
      toast({
        title: "Exportado com sucesso",
        description: "O arquivo CSV foi baixado.",
      })
    } else {
      exportToPDF(data, filename)
      toast({
        title: "Exportado com sucesso",
        description: "O arquivo foi baixado.",
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Exportar
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleExport("csv")}>
          <Table className="mr-2 h-4 w-4" />
          Exportar como XLSX
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport("pdf")}>
          <FileText className="mr-2 h-4 w-4" />
          Exportar como PDF
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
