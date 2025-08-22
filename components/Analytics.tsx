"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, TrendingUp, Star, Calendar, Briefcase, CheckCircle, Clock, XCircle, Eye } from "lucide-react"
import type { Submission } from "@/app/page"

interface AnalyticsProps {
  submissions: Submission[]
}

const Analytics: React.FC<AnalyticsProps> = ({ submissions }) => {
  // Calculate statistics
  const totalSubmissions = submissions.length
  const pendingCount = submissions.filter((s) => s.status === "pending").length
  const reviewedCount = submissions.filter((s) => s.status === "reviewed").length
  const acceptedCount = submissions.filter((s) => s.status === "accepted").length
  const rejectedCount = submissions.filter((s) => s.status === "rejected").length

  const averageRating =
    submissions.length > 0 ? submissions.reduce((acc, s) => acc + s.rating, 0) / submissions.length : 0

  // Get submissions by cargo
  const submissionsByCargo = submissions.reduce(
    (acc, sub) => {
      acc[sub.cargo] = (acc[sub.cargo] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  // Get submissions by date (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - i)
    return date.toISOString().split("T")[0]
  }).reverse()

  const submissionsByDate = last7Days.map((date) => {
    const count = submissions.filter((sub) => sub.submittedAt.toISOString().split("T")[0] === date).length
    return { date, count }
  })

  // Top rated submissions
  const topRatedSubmissions = submissions
    .filter((s) => s.rating > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)

  // Recent submissions
  const recentSubmissions = submissions.sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime()).slice(0, 5)

  const getStatusIcon = (status: Submission["status"]) => {
    switch (status) {
      case "pending":
        return <Clock size={16} className="text-yellow-500" />
      case "reviewed":
        return <Eye size={16} className="text-blue-500" />
      case "accepted":
        return <CheckCircle size={16} className="text-green-500" />
      case "rejected":
        return <XCircle size={16} className="text-red-500" />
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
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">
        Análisis y Estadísticas
      </h2>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Postulaciones</p>
                <p className="text-2xl font-bold">{totalSubmissions}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pendientes</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Aceptadas</p>
                <p className="text-2xl font-bold text-green-600">{acceptedCount}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Calificación Promedio</p>
                <p className="text-2xl font-bold">{averageRating.toFixed(1)}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={20} />
            Distribución por Estado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
              <div className="text-sm text-muted-foreground">Pendientes</div>
              <div className="text-xs text-muted-foreground">
                {totalSubmissions > 0 ? Math.round((pendingCount / totalSubmissions) * 100) : 0}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{reviewedCount}</div>
              <div className="text-sm text-muted-foreground">Revisadas</div>
              <div className="text-xs text-muted-foreground">
                {totalSubmissions > 0 ? Math.round((reviewedCount / totalSubmissions) * 100) : 0}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{acceptedCount}</div>
              <div className="text-sm text-muted-foreground">Aceptadas</div>
              <div className="text-xs text-muted-foreground">
                {totalSubmissions > 0 ? Math.round((acceptedCount / totalSubmissions) * 100) : 0}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
              <div className="text-sm text-muted-foreground">Rechazadas</div>
              <div className="text-xs text-muted-foreground">
                {totalSubmissions > 0 ? Math.round((rejectedCount / totalSubmissions) * 100) : 0}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submissions by Position */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase size={20} />
              Postulaciones por Cargo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(submissionsByCargo)
                .sort(([, a], [, b]) => b - a)
                .map(([cargo, count]) => (
                  <div key={cargo} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{cargo}</span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Actividad de los Últimos 7 Días
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {submissionsByDate.map(({ date, count }) => (
                <div key={date} className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {new Date(date).toLocaleDateString("es-ES", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <Badge variant="secondary">{count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Rated Submissions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star size={20} />
              Mejores Calificaciones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topRatedSubmissions.length > 0 ? (
                topRatedSubmissions.map((submission) => (
                  <div key={submission.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{submission.nombre}</div>
                      <div className="text-sm text-muted-foreground">{submission.cargo}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400" fill="currentColor" />
                      <span className="font-medium">{submission.rating}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No hay calificaciones disponibles</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Submissions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Postulaciones Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSubmissions.length > 0 ? (
                recentSubmissions.map((submission) => (
                  <div key={submission.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{submission.nombre}</div>
                      <div className="text-sm text-muted-foreground">{submission.cargo}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(submission.status)}
                      <span className="text-sm">{getStatusLabel(submission.status)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No hay postulaciones disponibles</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Analytics
