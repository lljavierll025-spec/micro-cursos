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
import { ArrowLeft } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function EditLessonPage() {
  const router = useRouter()
  const params = useParams()
  const { courseId, lessonId } = params
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [tipoContenido, setTipoContenido] = useState("VIDEO")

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
    // Aquí se llamaría al server action para actualizar la lección
    router.push(`/admin/courses/${courseId}/lessons`)
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Cargando...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Link href={`/admin/courses/${courseId}/lessons`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Lecciones
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Editar Lección</CardTitle>
            <CardDescription>
              Modifica la información de la lección
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="titulo">Título de la Lección</Label>
                <Input
                  id="titulo"
                  defaultValue="¿Qué es React?"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo de Contenido</Label>
                  <Select value={tipoContenido} onValueChange={setTipoContenido} required>
                    <SelectTrigger id="tipo">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="VIDEO">Video</SelectItem>
                      <SelectItem value="TEXTO">Texto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duracion">Duración (minutos)</Label>
                  <Input
                    id="duracion"
                    type="number"
                    defaultValue="8"
                    required
                  />
                </div>
              </div>

              {tipoContenido === 'VIDEO' ? (
                <div className="space-y-2">
                  <Label htmlFor="urlVideo">URL del Video</Label>
                  <Input
                    id="urlVideo"
                    type="url"
                    defaultValue="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    required
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="contenido">Contenido de la Lección</Label>
                  <Textarea
                    id="contenido"
                    placeholder="Escribe el contenido de la lección..."
                    rows={10}
                    required
                  />
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Guardar Cambios
                </Button>
                <Button type="button" variant="destructive">
                  Eliminar Lección
                </Button>
                <Link href={`/admin/courses/${courseId}/lessons`}>
                  <Button type="button" variant="outline">
                    Cancelar
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
