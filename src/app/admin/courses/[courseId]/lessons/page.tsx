"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Edit, Play, FileText } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function AdminLessonsPage() {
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
    titulo: "Introducción a React"
  }

  const lecciones = [
    { id: 1, titulo: "¿Qué es React?", orden: 1, tipoContenido: "VIDEO", duracion: 8, tieneQuiz: true },
    { id: 2, titulo: "Configuración del entorno", orden: 2, tipoContenido: "TEXTO", duracion: 10, tieneQuiz: false },
    { id: 3, titulo: "Componentes y Props", orden: 3, tipoContenido: "VIDEO", duracion: 12, tieneQuiz: true },
    { id: 4, titulo: "Estado y Ciclo de Vida", orden: 4, tipoContenido: "VIDEO", duracion: 15, tieneQuiz: true },
    { id: 5, titulo: "Manejo de Eventos", orden: 5, tipoContenido: "TEXTO", duracion: 10, tieneQuiz: false },
    { id: 6, titulo: "Renderizado Condicional", orden: 6, tipoContenido: "VIDEO", duracion: 8, tieneQuiz: true },
    { id: 7, titulo: "Listas y Keys", orden: 7, tipoContenido: "VIDEO", duracion: 12, tieneQuiz: true },
    { id: 8, titulo: "Hooks Básicos", orden: 8, tipoContenido: "VIDEO", duracion: 15, tieneQuiz: true }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Link href={`/admin/courses/${courseId}`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Curso
          </Button>
        </Link>

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Lecciones: {curso.titulo}</h1>
            <p className="text-muted-foreground mt-1">
              Gestiona las lecciones del curso
            </p>
          </div>
          <Link href={`/admin/courses/${courseId}/lessons/new`}>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Lección
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lecciones ({lecciones.length})</CardTitle>
            <CardDescription>
              Arrastra para reordenar las lecciones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lecciones.map((leccion) => (
                <div
                  key={leccion.id}
                  className="flex items-center gap-4 rounded-lg border border-border p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted font-semibold">
                    {leccion.orden}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{leccion.titulo}</h3>
                      {leccion.tipoContenido === 'VIDEO' ? (
                        <Badge variant="secondary">
                          <Play className="mr-1 h-3 w-3" />
                          Video
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <FileText className="mr-1 h-3 w-3" />
                          Texto
                        </Badge>
                      )}
                      {leccion.tieneQuiz && (
                        <Badge variant="outline">Con Quiz</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {leccion.duracion} minutos
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {leccion.tieneQuiz && (
                      <Link href={`/admin/courses/${courseId}/lessons/${leccion.id}/quiz`}>
                        <Button variant="outline" size="sm">
                          Editar Quiz
                        </Button>
                      </Link>
                    )}
                    <Link href={`/admin/courses/${courseId}/lessons/${leccion.id}`}>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
