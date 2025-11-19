"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, CheckCircle, FileText, Play } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function LessonPage() {
  const router = useRouter()
  const params = useParams()
  const { courseId, lessonId } = params
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [completed, setCompleted] = useState(false)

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
  const leccion = {
    id: lessonId,
    titulo: "¿Qué es React?",
    orden: 1,
    tipoContenido: "VIDEO" as const,
    contenidoTexto: `
      <h2>Introducción a React</h2>
      <p>React es una biblioteca de JavaScript para construir interfaces de usuario. Fue desarrollada por Facebook y es mantenida por Facebook y una comunidad de desarrolladores individuales y empresas.</p>
      
      <h3>Características principales:</h3>
      <ul>
        <li><strong>Componentes:</strong> React te permite construir interfaces de usuario a partir de piezas individuales llamadas componentes.</li>
        <li><strong>Declarativo:</strong> React hace que sea sencillo crear interfaces de usuario interactivas.</li>
        <li><strong>Aprende una vez, escribe donde sea:</strong> Puedes desarrollar nuevas características sin reescribir el código existente.</li>
      </ul>

      <h3>¿Por qué React?</h3>
      <p>React te permite crear componentes reutilizables que puedes usar en diferentes partes de tu aplicación. Esto hace que tu código sea más mantenible y fácil de entender.</p>
    `,
    urlVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duracionMinutos: 8,
    tieneQuiz: true
  }

  const navegacion = {
    anterior: Number(lessonId) > 1 ? Number(lessonId) - 1 : null,
    siguiente: Number(lessonId) < 8 ? Number(lessonId) + 1 : null
  }

  const handleMarcarCompletado = () => {
    setCompleted(true)
    // Aquí se llamaría al server action para marcar como completada
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Link href={`/courses/${courseId}`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Curso
          </Button>
        </Link>

        <div className="space-y-6">
          {/* Lesson Header */}
          <Card>
            <CardHeader>
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="outline">Lección {leccion.orden}</Badge>
                {leccion.tipoContenido === 'VIDEO' ? (
                  <Badge>
                    <Play className="mr-1 h-3 w-3" />
                    Video
                  </Badge>
                ) : (
                  <Badge>
                    <FileText className="mr-1 h-3 w-3" />
                    Lectura
                  </Badge>
                )}
                <Badge variant="secondary">{leccion.duracionMinutos} min</Badge>
              </div>
              <CardTitle className="text-2xl">{leccion.titulo}</CardTitle>
            </CardHeader>
          </Card>

          {/* Lesson Content */}
          <Card>
            <CardContent className="p-0">
              {leccion.tipoContenido === 'VIDEO' ? (
                <div className="aspect-video w-full overflow-hidden rounded-lg">
                  <iframe
                    src={leccion.urlVideo}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div
                  className="prose prose-invert max-w-none p-6"
                  dangerouslySetInnerHTML={{ __html: leccion.contenidoTexto || '' }}
                />
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                {!completed ? (
                  <Button onClick={handleMarcarCompletado} variant="outline">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Marcar como Completada
                  </Button>
                ) : (
                  <div className="flex items-center gap-2 text-success">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Lección Completada</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                {navegacion.anterior && (
                  <Link href={`/courses/${courseId}/lessons/${navegacion.anterior}`}>
                    <Button variant="outline">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Anterior
                    </Button>
                  </Link>
                )}
                {navegacion.siguiente && (
                  <Link href={`/courses/${courseId}/lessons/${navegacion.siguiente}`}>
                    <Button>
                      Siguiente
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quiz Section */}
          {leccion.tieneQuiz && (
            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle>Evaluación de la Lección</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">
                  Completa el cuestionario para evaluar tu comprensión de esta lección
                </p>
                <Link href={`/courses/${courseId}/lessons/${lessonId}/quiz`}>
                  <Button size="lg">
                    Iniciar Cuestionario
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
