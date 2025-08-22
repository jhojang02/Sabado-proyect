"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Phone, FileText, GraduationCap, BriefcaseBusiness, File, Star, Trash2, Eye, EyeOff } from "lucide-react"
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Submission } from "@/app/page"

interface SubmissionDisplayProps {
  submissions: Submission[]
  onUpdateSubmission: (id: number, updates: Partial<Submission>) => void
  onDeleteSubmission: (id: number) => void
}

const SubmissionDisplay: React.FC<SubmissionDisplayProps> = ({
  submissions,
  onUpdateSubmission,
  onDeleteSubmission,
}) => {
  const [expandedSubmissions, setExpandedSubmissions] = useState<Set<number>>(new Set())

  const toggleExpanded = (id: number) => {
    setExpandedSubmissions((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const getStatusColor = (status: Submission["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "reviewed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "accepted":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getStatusLabel = (status: Submission["status"]) => {
    switch (status) {
      case "pending":
        return "Pendiente"
      case "reviewed":
        return "Revisado"
      case "accepted":
        return "Aceptado"
      case "rejected":
        return "Rechazado"
      default:
        return status
    }
  }

  const generateProfileSummary = (submission: Submission) => {
    let summary = `Análisis de perfil para ${submission.nombre}: `
    summary += `El candidato ha manifestado interés en la posición de ${submission.cargo}. `

    if (submission.experiencia) {
      summary += `Se registra experiencia laboral en el ámbito de: "${submission.experiencia}". `
    }
    if (submission.educacion) {
      summary += `La formación académica indicada es: "${submission.educacion}". `
    }
    if (submission.mensaje) {
      summary += `Observaciones adicionales del candidato: "${submission.mensaje}". `
    }

    const contactInfo = []
    contactInfo.push(`Contacto principal vía correo electrónico: ${submission.email}`)
    if (submission.telefono) {
      contactInfo.push(`y número telefónico: ${submission.telefono}`)
    }
    summary += contactInfo.join(" ")

    const socialMediaLinks = []
    if (submission.facebook) socialMediaLinks.push(`Facebook`)
    if (submission.x) socialMediaLinks.push(`X`)
    if (submission.instagram) socialMediaLinks.push(`Instagram`)

    if (socialMediaLinks.length > 0) {
      summary += `. Presencia en plataformas sociales identificada: ${socialMediaLinks.join(", ")}.`
    } else {
      summary += `. No se han proporcionado enlaces a plataformas sociales.`
    }

    return summary.trim()
  }

  if (submissions.length === 0) {
    return (
      <Card className="text-center p-8">
        <CardContent>
          <h3 className="text-xl font-semibold text-muted-foreground">¡Nadie se ha postulado aún!</h3>
          <p className="text-muted-foreground mt-2">Sé el primero en enviar tu hoja de vida y aparecer aquí.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-center bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
        Postulaciones Recibidas ({submissions.length})
      </h3>

      <AnimatePresence>
        {submissions.map((submission) => {
          const isExpanded = expandedSubmissions.has(submission.id)

          return (
            <motion.div
              key={submission.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-white text-lg font-bold">
                      {submission.nombre.charAt(0).toUpperCase()}
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg font-semibold flex items-center gap-2">
                            {submission.nombre}
                            <Badge className={getStatusColor(submission.status)}>
                              {getStatusLabel(submission.status)}
                            </Badge>
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {submission.cargo} • {submission.submittedAt.toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Rating */}
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                onClick={() => onUpdateSubmission(submission.id, { rating: star })}
                                className="text-yellow-400 hover:text-yellow-500 transition-colors"
                              >
                                <Star size={16} fill={star <= submission.rating ? "currentColor" : "none"} />
                              </button>
                            ))}
                          </div>

                          {/* Actions */}
                          <Button variant="ghost" size="sm" onClick={() => toggleExpanded(submission.id)}>
                            {isExpanded ? <EyeOff size={16} /> : <Eye size={16} />}
                          </Button>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                                <Trash2 size={16} />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>¿Eliminar postulación?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Esta acción no se puede deshacer. Se eliminará permanentemente la postulación de{" "}
                                  {submission.nombre}.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => onDeleteSubmission(submission.id)}
                                  className="bg-red-500 hover:bg-red-600"
                                >
                                  Eliminar
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>

                      {/* Basic Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm mb-4">
                        <div className="flex items-center gap-2">
                          <Mail size={16} className="text-muted-foreground" />
                          <a href={`mailto:${submission.email}`} className="text-blue-600 hover:underline">
                            {submission.email}
                          </a>
                        </div>
                        {submission.telefono && (
                          <div className="flex items-center gap-2">
                            <Phone size={16} className="text-muted-foreground" />
                            <a href={`tel:${submission.telefono}`} className="text-blue-600 hover:underline">
                              {submission.telefono}
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Status and Notes */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="text-sm font-medium">Estado:</label>
                          <Select
                            value={submission.status}
                            onValueChange={(value: Submission["status"]) =>
                              onUpdateSubmission(submission.id, { status: value })
                            }
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pendiente</SelectItem>
                              <SelectItem value="reviewed">Revisado</SelectItem>
                              <SelectItem value="accepted">Aceptado</SelectItem>
                              <SelectItem value="rejected">Rechazado</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Notas internas:</label>
                          <Textarea
                            value={submission.notes}
                            onChange={(e) => onUpdateSubmission(submission.id, { notes: e.target.value })}
                            placeholder="Agregar notas..."
                            className="mt-1"
                            rows={2}
                          />
                        </div>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4 pt-4 border-t"
                          >
                            {/* Experience */}
                            {submission.experiencia && (
                              <div>
                                <h5 className="font-medium flex items-center gap-2 mb-2">
                                  <BriefcaseBusiness size={16} className="text-purple-500" />
                                  Experiencia:
                                </h5>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                  {submission.experiencia}
                                </p>
                              </div>
                            )}

                            {/* Education */}
                            {submission.educacion && (
                              <div>
                                <h5 className="font-medium flex items-center gap-2 mb-2">
                                  <GraduationCap size={16} className="text-emerald-500" />
                                  Educación:
                                </h5>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                  {submission.educacion}
                                </p>
                              </div>
                            )}

                            {/* Message */}
                            {submission.mensaje && (
                              <div>
                                <h5 className="font-medium flex items-center gap-2 mb-2">
                                  <FileText size={16} className="text-red-500" />
                                  Mensaje Adicional:
                                </h5>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                  "{submission.mensaje}"
                                </p>
                              </div>
                            )}

                            {/* Social Media */}
                            {(submission.facebook || submission.x || submission.instagram) && (
                              <div>
                                <h5 className="font-medium mb-2">Redes Sociales:</h5>
                                <div className="flex flex-wrap gap-3">
                                  {submission.facebook && (
                                    <a
                                      href={submission.facebook}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors"
                                    >
                                      <FaFacebook size={16} /> Facebook
                                    </a>
                                  )}
                                  {submission.x && (
                                    <a
                                      href={submission.x}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1 text-gray-700 hover:text-black transition-colors"
                                    >
                                      <FaTwitter size={16} /> X
                                    </a>
                                  )}
                                  {submission.instagram && (
                                    <a
                                      href={submission.instagram}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1 text-pink-500 hover:text-pink-700 transition-colors"
                                    >
                                      <FaInstagram size={16} /> Instagram
                                    </a>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* CV File */}
                            {submission.cvFile && (
                              <div>
                                <h5 className="font-medium flex items-center gap-2 mb-2">
                                  <File size={16} className="text-green-500" />
                                  CV Adjunto:
                                </h5>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                  {submission.cvFile.name}
                                </p>
                              </div>
                            )}

                            {/* AI Analysis */}
                            <div>
                              <h5 className="font-medium mb-2 text-blue-700 dark:text-blue-400">
                                Análisis de Perfil (Generado por IA):
                              </h5>
                              <p className="text-sm leading-relaxed bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                                {generateProfileSummary(submission)}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

export default SubmissionDisplay
