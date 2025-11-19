"use client"

import { useEffect, useState } from "react"
import { useRouter } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Search, Filter } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function CoursesPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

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
  const cursos = [
    {
      id: 1,
      titulo: "Introducción a React",
      descripcion: "Aprende los fundamentos de React y crea aplicaciones web modernas",
      nivel: "PRINCIPIANTE",
      duracionEstimada: 120,
      lecciones: 8,
      inscritos: 245,
      inscrito: true
    },
    {
      id: 2,
      titulo: "TypeScript Avanzado",
      descripcion: "Domina TypeScript y sus características avanzadas",
      nivel: "AVANZADO",
      duracionEstimada: 180,
      lecciones: 10,
      inscritos: 189,
      inscrito: true
    },
    {
      id: 3,
      titulo: "Gestión de Proyectos Ágiles",
      descripcion: "Metodologías ágiles aplicadas a proyectos reales",
      nivel: "INTERMEDIO",
      duracionEstimada: 150,
      lecciones: 12,
      inscritos: 312,
      inscrito: true
    },
    {
      id: 4,
      titulo: "Fundamentos de UX/UI",
      descripcion: "Principios de diseño de experiencia e interfaz de usuario",
      nivel: "PRINCIPIANTE",
      duracionEstimada: 90,
      lecciones: 6,
      inscritos: 428,
      inscrito: false
    },
    {
      id: 5,
      titulo: "Docker para Desarrolladores",
      descripcion: "Aprende a containerizar tus aplicaciones con Docker",
      nivel: "INTERMEDIO",
      duracionEstimada: 135,
      lecciones: 9,
      inscritos: 167,
      inscrito: false
    },
    {
      id: 6,
      titulo: "Bases de Datos SQL",
      descripcion: "Domina SQL y el diseño de bases de datos relacionales",
      nivel: "PRINCIPIANTE",
      duracionEstimada: 100,
      lecciones: 7,
      inscritos: 503,
      inscrito: false
    }
  ]

  const nivelColors = {
    PRINCIPIANTE: "bg-green-500/10 text-green-500",
    INTERMEDIO: "bg-yellow-500/10 text-yellow-500",
    AVANZADO: "bg-red-500/10 text-red-500"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Catálogo de Cursos</h1>
          <p className="text-muted-foreground mt-1">
            Explora y matricúlate en nuestros microcursos
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar cursos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtros
          </Button>
        </div>

        {/* Course Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cursos.map((curso) => (
            <Card key={curso.id} className="flex flex-col">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Badge className={nivelColors[curso.nivel as keyof typeof nivelColors]}>
                    {curso.nivel}
                  </Badge>
                  {curso.inscrito && (
                    <Badge variant="outline" className="border-primary text-primary">
                      Inscrito
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{curso.titulo}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {curso.descripcion}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{curso.lecciones} lecciones</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{curso.duracionEstimada} minutos</span>
                  </div>
                  <div className="text-xs">
                    {curso.inscritos} estudiantes inscritos
                  </div>
                </div>
                
                <Link href={`/courses/${curso.id}`}>
                  <Button className="mt-4 w-full">
                    {curso.inscrito ? 'Continuar Curso' : 'Ver Detalles'}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
