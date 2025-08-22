"use client"

import type React from "react"
import { Download, FileText, Table } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Submission } from "@/app/page"

interface ExportToolsProps {
  submissions: Submission[]
}

const ExportTools: React.FC<ExportToolsProps> = ({ submissions }) => {
  const exportToCSV = () => {
    const headers = [
      "Nombre",
      "Email",
      "Teléfono",
      "Cargo",
      "Estado",
      "Calificación",
      "Fecha de Postulación",
      "Experiencia",
      "Educación",
      "Mensaje",
      "Facebook",
      "X (Twitter)",
      "Instagram",
      "Notas",
    ]

    const csvContent = [
      headers.join(","),
      ...submissions.map((sub) =>
        [
          `"${sub.nombre}"`,
          `"${sub.email}"`,
          `"${sub.telefono}"`,
          `"${sub.cargo}"`,
          `"${sub.status}"`,
          sub.rating,
          `"${sub.submittedAt.toLocaleDateString()}"`,
          `"${sub.experiencia.replace(/"/g, '""')}"`,
          `"${sub.educacion.replace(/"/g, '""')}"`,
          `"${sub.mensaje.replace(/"/g, '""')}"`,
          `"${sub.facebook}"`,
          `"${sub.x}"`,
          `"${sub.instagram}"`,
          `"${sub.notes.replace(/"/g, '""')}"`,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `postulaciones_${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportToJSON = () => {
    const jsonContent = JSON.stringify(submissions, null, 2)
    const blob = new Blob([jsonContent], { type: "application/json" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `postulaciones_${new Date().toISOString().split("T")[0]}.json`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const generateReport = () => {
    const report = `
REPORTE DE POSTULACIONES
========================
Fecha de generación: ${new Date().toLocaleString()}
Total de postulaciones: ${submissions.length}

ESTADÍSTICAS POR ESTADO:
- Pendientes: ${submissions.filter((s) => s.status === "pending").length}
- Revisadas: ${submissions.filter((s) => s.status === "reviewed").length}
- Aceptadas: ${submissions.filter((s) => s.status === "accepted").length}
- Rechazadas: ${submissions.filter((s) => s.status === "rejected").length}

ESTADÍSTICAS POR CARGO:
${Array.from(new Set(submissions.map((s) => s.cargo)))
  .map((cargo) => `- ${cargo}: ${submissions.filter((s) => s.cargo === cargo).length}`)
  .join("\n")}

CALIFICACIÓN PROMEDIO: ${submissions.length > 0 ? (submissions.reduce((acc, s) => acc + s.rating, 0) / submissions.length).toFixed(1) : "N/A"}

DETALLE DE POSTULACIONES:
${submissions
  .map(
    (sub, index) => `
${index + 1}. ${sub.nombre}
   Email: ${sub.email}
   Cargo: ${sub.cargo}
   Estado: ${sub.status}
   Calificación: ${sub.rating}/5
   Fecha: ${sub.submittedAt.toLocaleDateString()}
   ${sub.notes ? `Notas: ${sub.notes}` : ""}
`,
  )
  .join("\n")}
    `.trim()

    const blob = new Blob([report], { type: "text/plain;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `reporte_postulaciones_${new Date().toISOString().split("T")[0]}.txt`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (submissions.length === 0) {
    return null
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Button onClick={exportToCSV} variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
            <Table size={16} />
            Exportar CSV
          </Button>
          <Button onClick={exportToJSON} variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
            <Download size={16} />
            Exportar JSON
          </Button>
          <Button
            onClick={generateReport}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-transparent"
          >
            <FileText size={16} />
            Generar Reporte
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {submissions.length} postulación{submissions.length !== 1 ? "es" : ""} disponible
          {submissions.length !== 1 ? "s" : ""} para exportar
        </p>
      </CardContent>
    </Card>
  )
}

export default ExportTools
