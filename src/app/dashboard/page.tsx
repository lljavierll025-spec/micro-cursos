"use client"

import { useEffect, useState } from "react"
import { useRouter } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { StatCard } from "@/components/stat-card"
import { ProgressRing } from "@/components/progress-ring"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Clock, Award, TrendingUp, PlayCircle } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionUser = getSession()
    if (!sessionUser) {
      router.push('/login')
      return
    }
    if (sessionUser.rol === 'ADMIN') {
      router.push('/admin')
      return
    }
    setUser(sessionUser)
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Cargando...</div>
  }

  // Datos de ejemplo
  const stats = {
    cursosActivos: 3,
    cursosCompletados: 12,
    horasAprendizaje: 24,
    promedioCalificacion: 92
  }

  const cursosEnProgreso = [
    { id: 1, titulo: "Introducción a React", progreso: 75, lecciones: 8, leccionesCompletadas: 6 },
    { id: 2, titulo: "TypeScript Avanzado", progreso: 40, lecciones: 10, leccionesCompletadas: 4 },
    { id: 3, titulo: "Gestión de Proyectos Ágiles", progreso: 20, lecciones: 12, leccionesCompletadas: 2 }
  ]

  const logrosRecientes = [
    { titulo: "Completó 'Fundamentos de JavaScript'", fecha: "Hace 2 días", puntaje: 95 },
    { titulo: "Aprobó quiz de 'CSS Grid Layout'", fecha: "Hace 5 días", puntaje: 88 },
    { titulo: "Completó 'Introducción a Node.js'", fecha: "Hace 1 semana", puntaje: 92 }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Bienvenido, {user?.nombre}</h1>
          <p className="text-muted-foreground mt-1">
            Continúa tu camino de aprendizaje
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Cursos Activos"
            value={stats.cursosActivos}
            icon={BookOpen}
            description="En progreso"
          />
          <StatCard
            title="Cursos Completados"
            value={stats.cursosCompletados}
            icon={Award}
            description="Total completados"
          />
          <StatCard
            title="Horas de Aprendizaje"
            value={stats.horasAprendizaje}
            icon={Clock}
            description="Este mes"
          />
          <StatCard
            title="Promedio"
            value={`${stats.promedioCalificacion}%`}
            icon={TrendingUp}
            description="Calificación general"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Cursos en Progreso */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Cursos en Progreso</CardTitle>
                <CardDescription>Continúa donde lo dejaste</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {cursosEnProgreso.map((curso) => (
                  <div key={curso.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{curso.titulo}</h3>
                        <p className="text-sm text-muted-foreground">
                          {curso.leccionesCompletadas} de {curso.lecciones} lecciones
                        </p>
                      </div>
                      <Link href={`/courses/${curso.id}`}>
                        <Button size="sm">
                          <PlayCircle className="mr-2 h-4 w-4" />
                          Continuar
                        </Button>
                      </Link>
                    </div>
                    <Progress value={curso.progreso} />
                  </div>
                ))}
                
                <Link href="/courses">
                  <Button variant="outline" className="w-full mt-4">
                    Ver Todos los Cursos
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Progreso General y Logros */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Progreso General</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ProgressRing progress={stats.promedioCalificacion} />
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Excelente progreso este mes
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Logros Recientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {logrosRecientes.map((logro, index) => (
                    <div key={index} className="border-b border-border pb-3 last:border-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="text-sm font-medium">{logro.titulo}</p>
                          <p className="text-xs text-muted-foreground">{logro.fecha}</p>
                        </div>
                        <span className="text-sm font-semibold text-primary">
                          {logro.puntaje}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
