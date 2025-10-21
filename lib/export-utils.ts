import type { Cliente } from "./mock-data"

export function exportToCSV(data: Cliente[], filename: string) {
  const headers = ["Nome", "Empresa", "Email", "Telefone", "Status", "Valor Potencial"]
  const rows = data.map((cliente) => [
    cliente.nome,
    cliente.empresa,
    cliente.email,
    cliente.telefone,
    cliente.status,
    cliente.valor_potencial?.toString() || "",
  ])

  const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)

  link.setAttribute("href", url)
  link.setAttribute("download", `${filename}.csv`)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function exportToPDF(data: Cliente[], filename: string) {
  // Mock PDF export - in production this would use a library like jsPDF
  const content = data
    .map(
      (cliente) =>
        `${cliente.nome} - ${cliente.empresa}\nEmail: ${cliente.email}\nTelefone: ${cliente.telefone}\nStatus: ${cliente.status}\n\n`,
    )
    .join("")

  const blob = new Blob([content], { type: "text/plain" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)

  link.setAttribute("href", url)
  link.setAttribute("download", `${filename}.txt`)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
