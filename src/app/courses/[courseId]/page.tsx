"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Clock, Play, CheckCircle2, Circle, ArrowLeft } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function CourseDetailPage() {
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
    descripcion: "Aprende los fundamentos de React y crea aplicaciones web modernas interactivas",
    nivel: "PRINCIPIANTE",
    duracionEstimada: 120,
    inscritos: 245,
    inscrito: true,
    progreso: 75
  }

  const lecciones = [
    { id: 1, titulo: "¿Qué es React?", duracion: 8, completada: true, tipoContenido: "VIDEO" },
    { id: 2, titulo: "Configuración del entorno", duracion: 10, completada: true, tipoContenido: "TEXTO" },
    { id: 3, titulo: "Componentes y Props", duracion: 12, completada: true, tipoContenido: "VIDEO" },
    { id: 4, titulo: "Estado y Ciclo de Vida", duracion: 15, completada: true, tipoContenido: "VIDEO" },
    { id: 5, titulo: "Manejo de Eventos", duracion: 10, completada: true, tipoContenido: "TEXTO" },
    { id: 6, titulo: "Renderizado Condicional", duracion: 8, completada: true, tipoContenido: "VIDEO" },
    { id: 7, titulo: "Listas y Keys", duracion: 12, completada: false, tipoContenido: "VIDEO" },
    { id: 8, titulo: "Hooks Básicos", duracion: 15, completada: false, tipoContenido: "VIDEO" }
  ]

  const leccionesCompletadas = lecciones.filter(l => l.completada).length

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/courses">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Catálogo
          </Button>
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Course Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge>{curso.nivel}</Badge>
                  {curso.inscrito && (
                    <Badge variant="outline" className="border-primary text-primary">
                      Inscrito
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-3xl">{curso.titulo}</CardTitle>
                <CardDescription className="text-base">
                  {curso.descripcion}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{lecciones.length} lecciones</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{curso.duracionEstimada} minutos</span>
                  </div>
                  <div>{curso.inscritos} estudiantes</div>
                </div>

                {curso.inscrito && (
                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium">Tu Progreso</span>
                      <span className="text-muted-foreground">
                        {leccionesCompletadas} de {lecciones.length} lecciones
                      </span>
                    </div>
                    <Progress value={curso.progreso} />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Lessons List */}
            <Card>
              <CardHeader>
                <CardTitle>Contenido del Curso</CardTitle>
                <CardDescription>
                  {lecciones.length} lecciones • {curso.duracionEstimada} minutos en total
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lecciones.map((leccion, index) => (
                    <Link
                      key={leccion.id}
                      href={`/courses/${courseId}/lessons/${leccion.id}`}
                      className="block"
                    >
                      <div className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                          {index + 1}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{leccion.titulo}</h3>
                            {leccion.tipoContenido === 'VIDEO' && (
                              <Play className="h-3 w-3 text-muted-foreground" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {leccion.duracion} minutos
                          </p>
                        </div>

                        {leccion.completada ? (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {!curso.inscrito ? (
                  <Button className="w-full" size="lg">
                    Inscribirse al Curso
                  </Button>
                ) : (
                  <>
                    <Link href={`/courses/${courseId}/lessons/${lecciones.find(l => !l.completada)?.id || 1}`}>
                      <Button className="w-full" size="lg">
                        <Play className="mr-2 h-4 w-4" />
                        Continuar Aprendiendo
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full">
                      Resetear Progreso
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
