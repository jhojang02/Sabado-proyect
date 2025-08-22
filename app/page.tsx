"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import VacanteForm from "@/components/VacanteForm"
import SubmissionDisplay from "@/components/SubmissionDisplay"
import Analytics from "@/components/Analytics"
import SearchFilters from "@/components/SearchFilters"
import ExportTools from "@/components/ExportTools"
import { Moon, Sun, BarChart3, Users, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface Submission {
  id: number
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
  status: "pending" | "reviewed" | "accepted" | "rejected"
  rating: number
  notes: string
  submittedAt: Date
}

const App = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [filteredSubmissions, setFilteredSubmissions] = useState<Submission[]>([])
  const [activeTab, setActiveTab] = useState<"form" | "submissions" | "analytics">("form")
  const [darkMode, setDarkMode] = useState(false)

  // Load submissions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("job-submissions")
    if (saved) {
      const parsed = JSON.parse(saved).map((sub: any) => ({
        ...sub,
        submittedAt: new Date(sub.submittedAt),
      }))
      setSubmissions(parsed)
      setFilteredSubmissions(parsed)
    }
  }, [])

  // Save submissions to localStorage whenever they change
  useEffect(() => {
    if (submissions.length > 0) {
      localStorage.setItem("job-submissions", JSON.stringify(submissions))
    }
  }, [submissions])

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const handleNewSubmission = (
    newSubmission: Omit<Submission, "id" | "status" | "rating" | "notes" | "submittedAt">,
  ) => {
    const submission: Submission = {
      ...newSubmission,
      id: Date.now(),
      status: "pending",
      rating: 0,
      notes: "",
      submittedAt: new Date(),
    }
    setSubmissions((prev) => [submission, ...prev])
    setFilteredSubmissions((prev) => [submission, ...prev])
  }

  const handleUpdateSubmission = (id: number, updates: Partial<Submission>) => {
    setSubmissions((prev) => prev.map((sub) => (sub.id === id ? { ...sub, ...updates } : sub)))
    setFilteredSubmissions((prev) => prev.map((sub) => (sub.id === id ? { ...sub, ...updates } : sub)))
  }

  const handleDeleteSubmission = (id: number) => {
    setSubmissions((prev) => prev.filter((sub) => sub.id !== id))
    setFilteredSubmissions((prev) => prev.filter((sub) => sub.id !== id))
  }

  const handleFilter = (filtered: Submission[]) => {
    setFilteredSubmissions(filtered)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-blue-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.h1
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-700 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Sistema de Postulaciones
            </motion.h1>

            <div className="flex items-center gap-4">
              {/* Tab Navigation */}
              <nav className="flex gap-2">
                <Button
                  variant={activeTab === "form" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("form")}
                  className="flex items-center gap-2"
                >
                  <FileText size={16} />
                  Formulario
                </Button>
                <Button
                  variant={activeTab === "submissions" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("submissions")}
                  className="flex items-center gap-2"
                >
                  <Users size={16} />
                  Postulaciones ({submissions.length})
                </Button>
                <Button
                  variant={activeTab === "analytics" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("analytics")}
                  className="flex items-center gap-2"
                >
                  <BarChart3 size={16} />
                  Análisis
                </Button>
              </nav>

              {/* Dark Mode Toggle */}
              <Button variant="ghost" size="sm" onClick={() => setDarkMode(!darkMode)} className="p-2">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "form" && <VacanteForm onNewSubmission={handleNewSubmission} />}

          {activeTab === "submissions" && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <SearchFilters submissions={submissions} onFilter={handleFilter} />
                </div>
                <ExportTools submissions={filteredSubmissions} />
              </div>
              <SubmissionDisplay
                submissions={filteredSubmissions}
                onUpdateSubmission={handleUpdateSubmission}
                onDeleteSubmission={handleDeleteSubmission}
              />
            </div>
          )}

          {activeTab === "analytics" && <Analytics submissions={submissions} />}
        </motion.div>
      </main>
    </div>
  )
}

export default App
