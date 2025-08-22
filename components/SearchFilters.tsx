"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Submission } from "@/app/page"

interface SearchFiltersProps {
  submissions: Submission[]
  onFilter: (filtered: Submission[]) => void
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ submissions, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [cargoFilter, setCargoFilter] = useState<string>("all")
  const [ratingFilter, setRatingFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("all")

  // Get unique cargos for filter
  const uniqueCargos = Array.from(new Set(submissions.map((s) => s.cargo))).sort()

  useEffect(() => {
    let filtered = submissions

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (submission) =>
          submission.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          submission.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          submission.experiencia.toLowerCase().includes(searchTerm.toLowerCase()) ||
          submission.educacion.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((submission) => submission.status === statusFilter)
    }

    // Cargo filter
    if (cargoFilter !== "all") {
      filtered = filtered.filter((submission) => submission.cargo === cargoFilter)
    }

    // Rating filter
    if (ratingFilter !== "all") {
      const rating = Number.parseInt(ratingFilter)
      filtered = filtered.filter((submission) => submission.rating >= rating)
    }

    // Date filter
    if (dateFilter !== "all") {
      const now = new Date()
      const filterDate = new Date()

      switch (dateFilter) {
        case "today":
          filterDate.setHours(0, 0, 0, 0)
          filtered = filtered.filter((submission) => submission.submittedAt >= filterDate)
          break
        case "week":
          filterDate.setDate(now.getDate() - 7)
          filtered = filtered.filter((submission) => submission.submittedAt >= filterDate)
          break
        case "month":
          filterDate.setMonth(now.getMonth() - 1)
          filtered = filtered.filter((submission) => submission.submittedAt >= filterDate)
          break
      }
    }

    onFilter(filtered)
  }, [searchTerm, statusFilter, cargoFilter, ratingFilter, dateFilter, submissions, onFilter])

  const clearFilters = () => {
    setSearchTerm("")
    setStatusFilter("all")
    setCargoFilter("all")
    setRatingFilter("all")
    setDateFilter("all")
  }

  const activeFiltersCount = [statusFilter, cargoFilter, ratingFilter, dateFilter].filter((f) => f !== "all").length

  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Buscar por nombre, email, cargo, experiencia..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
                <SelectItem value="reviewed">Revisado</SelectItem>
                <SelectItem value="accepted">Aceptado</SelectItem>
                <SelectItem value="rejected">Rechazado</SelectItem>
              </SelectContent>
            </Select>

            <Select value={cargoFilter} onValueChange={setCargoFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Cargo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los cargos</SelectItem>
                {uniqueCargos.map((cargo) => (
                  <SelectItem key={cargo} value={cargo}>
                    {cargo}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Calificación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las calificaciones</SelectItem>
                <SelectItem value="5">5 estrellas</SelectItem>
                <SelectItem value="4">4+ estrellas</SelectItem>
                <SelectItem value="3">3+ estrellas</SelectItem>
                <SelectItem value="2">2+ estrellas</SelectItem>
                <SelectItem value="1">1+ estrellas</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Fecha" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las fechas</SelectItem>
                <SelectItem value="today">Hoy</SelectItem>
                <SelectItem value="week">Última semana</SelectItem>
                <SelectItem value="month">Último mes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters */}
          {(activeFiltersCount > 0 || searchTerm) && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Filtros activos:</span>
              {searchTerm && (
                <Badge variant="secondary" className="gap-1">
                  Búsqueda: "{searchTerm}"
                  <button onClick={() => setSearchTerm("")}>
                    <X size={12} />
                  </button>
                </Badge>
              )}
              {statusFilter !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Estado: {statusFilter}
                  <button onClick={() => setStatusFilter("all")}>
                    <X size={12} />
                  </button>
                </Badge>
              )}
              {cargoFilter !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Cargo: {cargoFilter}
                  <button onClick={() => setCargoFilter("all")}>
                    <X size={12} />
                  </button>
                </Badge>
              )}
              {ratingFilter !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Rating: {ratingFilter}+ estrellas
                  <button onClick={() => setRatingFilter("all")}>
                    <X size={12} />
                  </button>
                </Badge>
              )}
              {dateFilter !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Fecha: {dateFilter}
                  <button onClick={() => setDateFilter("all")}>
                    <X size={12} />
                  </button>
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <Filter size={16} className="mr-1" />
                Limpiar filtros
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default SearchFilters
