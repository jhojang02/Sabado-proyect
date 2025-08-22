"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import {
  Briefcase,
  User,
  Mail,
  Phone,
  FileText,
  Send,
  GraduationCap,
  BriefcaseBusiness,
  Upload,
  CheckCircle,
} from "lucide-react"
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

interface FormData {
  nombre: string
  email: string
  telefono: string
  cargo: string
  experiencia: string
  educacion: string
  mensaje: string
  cvFile: File | null
  facebook: string
  x: string
  instagram: string
}

interface VacanteFormProps {
  onNewSubmission: (submission: FormData) => void
}

const VacanteForm: React.FC<VacanteFormProps> = ({ onNewSubmission }) => {
  const { toast } = useToast()
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    email: "",
    telefono: "",
    cargo: "",
    experiencia: "",
    educacion: "",
    mensaje: "",
    cvFile: null,
    facebook: "",
    x: "",
    instagram: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const cargos = [
    "Administrativo",
    "Desarrollo",
    "Operarios",
    "Auxiliares",
    "Analistas",
    "Diseñador UX/UI",
    "Especialista en Marketing Digital",
    "Contador",
    "Gerente de Proyectos",
    "Soporte Técnico",
    "Recursos Humanos",
    "Ventas",
    "Logística",
  ]

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, cvFile: file }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    onNewSubmission(formData)

    // Reset form
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      cargo: "",
      experiencia: "",
      educacion: "",
      mensaje: "",
      cvFile: null,
      facebook: "",
      x: "",
      instagram: "",
    })

    toast({
      title: "¡Postulación enviada!",
      description: "Tu aplicación ha sido recibida exitosamente.",
    })

    setIsSubmitting(false)
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
          Sube tu Hoja de Vida
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                placeholder="Tu Nombre Completo"
                value={formData.nombre}
                onChange={(e) => handleChange("nombre", e.target.value)}
                className="pl-10"
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="email"
                placeholder="Correo Electrónico"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="pl-10"
                required
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="tel"
                placeholder="Número de Teléfono"
                value={formData.telefono}
                onChange={(e) => handleChange("telefono", e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10" size={20} />
              <Select value={formData.cargo} onValueChange={(value) => handleChange("cargo", value)} required>
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder="Selecciona un cargo" />
                </SelectTrigger>
                <SelectContent>
                  {cargos.map((cargo) => (
                    <SelectItem key={cargo} value={cargo}>
                      {cargo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Professional Information */}
          <div className="space-y-4">
            <div className="relative">
              <BriefcaseBusiness className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <Textarea
                placeholder="Describe tu experiencia laboral relevante (empresas, roles, logros...)"
                value={formData.experiencia}
                onChange={(e) => handleChange("experiencia", e.target.value)}
                className="pl-10 min-h-[100px]"
              />
            </div>

            <div className="relative">
              <GraduationCap className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <Textarea
                placeholder="Tu formación académica (títulos, instituciones, años...)"
                value={formData.educacion}
                onChange={(e) => handleChange("educacion", e.target.value)}
                className="pl-10 min-h-[80px]"
              />
            </div>

            <div className="relative">
              <FileText className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <Textarea
                placeholder="Cuéntanos algo más sobre ti o por qué eres el candidato ideal..."
                value={formData.mensaje}
                onChange={(e) => handleChange("mensaje", e.target.value)}
                className="pl-10 min-h-[120px]"
              />
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-semibold">Redes Sociales (Opcional)</h3>
            <div className="space-y-3">
              <div className="relative">
                <FaFacebook className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" size={20} />
                <Input
                  type="url"
                  placeholder="URL de tu perfil de Facebook"
                  value={formData.facebook}
                  onChange={(e) => handleChange("facebook", e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="relative">
                <FaTwitter className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
                <Input
                  type="url"
                  placeholder="URL de tu perfil de X (Twitter)"
                  value={formData.x}
                  onChange={(e) => handleChange("x", e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="relative">
                <FaInstagram className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-500" size={20} />
                <Input
                  type="url"
                  placeholder="URL de tu perfil de Instagram"
                  value={formData.instagram}
                  onChange={(e) => handleChange("instagram", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* File Upload */}
          <div className="relative border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-muted-foreground/50 transition-colors">
            <input
              type="file"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".pdf,.doc,.docx"
            />
            <div className="flex flex-col items-center justify-center">
              <Upload className="text-muted-foreground mb-2" size={30} />
              <p className="font-medium">
                {formData.cvFile ? formData.cvFile.name : "Arrastra tu CV aquí o haz clic para subir"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">(PDF, DOC, DOCX - Máx. 5MB)</p>
            </div>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="mr-2"
              >
                <CheckCircle size={20} />
              </motion.div>
            ) : (
              <Send size={20} className="mr-2" />
            )}
            {isSubmitting ? "Enviando..." : "Enviar Postulación"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default VacanteForm
