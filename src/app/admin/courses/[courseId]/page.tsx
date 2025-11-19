"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Award, TrendingUp, BookOpen, ArrowLeft } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function AdminCourseDetailPage() {
  const router = useRouter()
  const params = useParams()
  const courseId = params.courseId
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
  const curso = {
    id: courseId,
    titulo: "Introducción a React",
    descripcion: "Aprende los fundamentos de React y crea aplicaciones web modernas",
    nivel: "PRINCIPIANTE",
    lecciones: 8,
    inscritos: 245,
    completados: 167,
    promedioCalificacion: 89,
    tasaCompletacion: 68
  }

  const lecciones = [
    { id: 1, titulo: "¿Qué es React?", completados: 245, promedio: 92 },
    { id: 2, titulo: "Configuración del entorno", completados: 238, promedio: 88 },
    { id: 3, titulo: "Componentes y Props", completados: 220, promedio: 90 },
    { id: 4, titulo: "Estado y Ciclo de Vida", completados: 210, promedio: 87 },
    { id: 5, titulo: "Manejo de Eventos", completados: 195, promedio: 89 },
    { id: 6, titulo: "Renderizado Condicional", completados: 180, promedio: 91 },
    { id: 7, titulo: "Listas y Keys", completados: 172, promedio: 85 },
    { id: 8, titulo: "Hooks Básicos", completados: 167, promedio: 88 }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/admin/courses">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Cursos
          </Button>
        </Link>

        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold">{curso.titulo}</h1>
              <Badge>{curso.nivel}</Badge>
            </div>
            <p className="text-muted-foreground">{curso.descripcion}</p>
          </div>
          <Link href={`/admin/courses/${courseId}/lessons`}>
            <Button>Gestionar Lecciones</Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Inscritos"
            value={curso.inscritos}
            icon={Users}
            description="Estudiantes activos"
          />
          <StatCard
            title="Completados"
            value={curso.completados}
            icon={Award}
            description={`${curso.tasaCompletacion}% tasa`}
          />
          <StatCard
            title="Promedio"
            value={`${curso.promedioCalificacion}%`}
            icon={TrendingUp}
            description="Calificación general"
          />
          <StatCard
            title="Lecciones"
            value={curso.lecciones}
            icon={BookOpen}
            description="Total en el curso"
          />
        </div>

        {/* Lessons Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Rendimiento por Lección</CardTitle>
            <CardDescription>
              Estadísticas de cada lección del curso
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lecciones.map((leccion, index) => (
                <div key={leccion.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium">{leccion.titulo}</h3>
                        <p className="text-sm text-muted-foreground">
                          Promedio: {leccion.promedio}%
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{leccion.completados} completados</div>
                      <div className="text-xs text-muted-foreground">
                        {Math.round((leccion.completados / curso.inscritos) * 100)}% del total
                      </div>
                    </div>
                  </div>
                  <Progress value={(leccion.completados / curso.inscritos) * 100} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
