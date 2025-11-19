"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { StatCard } from "@/components/stat-card"
import { ProgressRing } from "@/components/progress-ring"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Clock, Award, TrendingUp, ArrowLeft } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function AdminUserDetailPage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.userId
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionUser = getSession()
    if (!sessionUser) {
      router.push('/login')
      return
    }
    if (sessionUser.rol !== 'ADMIN') {
      router.push('/dashboard')
      return
    }
    setUser(sessionUser)
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Cargando...</div>
  }

  // Datos de ejemplo
  const usuario = {
    id: userId,
    nombre: "Juan Pérez",
    email: "juan.perez@company.com",
    rol: "EMPLEADO",
    cursosActivos: 3,
    cursosCompletados: 12,
    horasAprendizaje: 45,
    promedio: 92
  }

  const cursosEnProgreso = [
    { id: 1, titulo: "Introducción a React", progreso: 75, calificacion: 95 },
    { id: 2, titulo: "TypeScript Avanzado", progreso: 40, calificacion: 88 },
    { id: 3, titulo: "Gestión de Proyectos Ágiles", progreso: 20, calificacion: null }
  ]

  const cursosCompletados = [
    { id: 4, titulo: "Fundamentos de JavaScript", completado: "15 Ene 2025", calificacion: 98 },
    { id: 5, titulo: "CSS Grid Layout", completado: "10 Ene 2025", calificacion: 92 },
    { id: 6, titulo: "Introducción a Node.js", completado: "05 Ene 2025", calificacion: 89 }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/admin/users">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Usuarios
          </Button>
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-bold">{usuario.nombre}</h1>
            <Badge variant="outline">{usuario.rol}</Badge>
          </div>
          <p className="text-muted-foreground">{usuario.email}</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Cursos Activos"
            value={usuario.cursosActivos}
            icon={BookOpen}
            description="En progreso"
          />
          <StatCard
            title="Cursos Completados"
            value={usuario.cursosCompletados}
            icon={Award}
            description="Total completados"
          />
          <StatCard
            title="Horas de Aprendizaje"
            value={usuario.horasAprendizaje}
            icon={Clock}
            description="Total acumuladas"
          />
          <StatCard
            title="Promedio"
            value={`${usuario.promedio}%`}
            icon={TrendingUp}
            description="Calificación general"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Cursos en Progreso */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Cursos en Progreso</CardTitle>
                <CardDescription>Estado actual de los cursos activos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {cursosEnProgreso.map((curso) => (
                  <div key={curso.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{curso.titulo}</h3>
                        {curso.calificacion && (
                          <p className="text-sm text-muted-foreground">
                            Calificación: {curso.calificacion}%
                          </p>
                        )}
                      </div>
                      <span className="text-sm font-medium">{curso.progreso}%</span>
                    </div>
                    <Progress value={curso.progreso} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Historial de Cursos Completados</CardTitle>
                <CardDescription>Últimos cursos finalizados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {cursosCompletados.map((curso) => (
                    <div key={curso.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                      <div>
                        <h3 className="font-medium">{curso.titulo}</h3>
                        <p className="text-sm text-muted-foreground">
                          Completado el {curso.completado}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-primary">
                        {curso.calificacion}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Progreso General */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Rendimiento General</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ProgressRing progress={usuario.promedio} />
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Excelente rendimiento en todos los cursos
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
