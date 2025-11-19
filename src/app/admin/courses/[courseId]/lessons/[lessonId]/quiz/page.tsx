"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Trash } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function QuizEditorPage() {
  const router = useRouter()
  const params = useParams()
  const { courseId, lessonId } = params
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí se llamaría al server action para crear/actualizar el quiz
    router.push(`/admin/courses/${courseId}/lessons`)
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Cargando...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Link href={`/admin/courses/${courseId}/lessons`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Lecciones
          </Button>
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold">Editar Cuestionario</h1>
          <p className="text-muted-foreground mt-1">
            Configura las preguntas y opciones del quiz
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quiz Config */}
          <Card>
            <CardHeader>
              <CardTitle>Configuración General</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="titulo">Título del Cuestionario</Label>
                <Input
                  id="titulo"
                  defaultValue="Quiz: ¿Qué es React?"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  defaultValue="Evalúa tu comprensión sobre los conceptos básicos de React"
                  rows={2}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="intentos">Intentos Permitidos</Label>
                  <Input
                    id="intentos"
                    type="number"
                    defaultValue="3"
                    min="1"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="puntajeMinimo">Puntaje Mínimo (%)</Label>
                  <Input
                    id="puntajeMinimo"
                    type="number"
                    defaultValue="70"
                    min="0"
                    max="100"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Questions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Preguntas</CardTitle>
                <CardDescription>Agrega preguntas al cuestionario</CardDescription>
              </div>
              <Button type="button" variant="outline" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Agregar Pregunta
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Question 1 */}
              <div className="space-y-4 rounded-lg border border-border p-4">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">Pregunta 1</Badge>
                  <Button type="button" variant="ghost" size="sm">
                    <Trash className="h-4 w-4 text-destructive" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Texto de la Pregunta</Label>
                  <Input defaultValue="¿Qué es React?" required />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Tipo de Pregunta</Label>
                    <Select defaultValue="MULTIPLE">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MULTIPLE">Opción Múltiple</SelectItem>
                        <SelectItem value="VERDADERO_FALSO">Verdadero/Falso</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Puntaje</Label>
                    <Input type="number" defaultValue="25" required />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Opciones</Label>
                    <Button type="button" variant="ghost" size="sm">
                      <Plus className="mr-2 h-3 w-3" />
                      Agregar Opción
                    </Button>
                  </div>

                  {/* Options */}
                  {[1, 2, 3, 4].map((opt) => (
                    <div key={opt} className="flex items-center gap-2">
                      <Checkbox id={`q1-opt${opt}`} />
                      <Label htmlFor={`q1-opt${opt}`} className="sr-only">Es correcta</Label>
                      <Input placeholder={`Opción ${opt}`} className="flex-1" />
                      <Button type="button" variant="ghost" size="sm">
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button type="submit" className="flex-1">
              Guardar Cuestionario
            </Button>
            <Link href={`/admin/courses/${courseId}/lessons`}>
              <Button type="button" variant="outline">
                Cancelar
              </Button>
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}
