"use client"

import { useEffect, useState } from "react"
import { useRouter } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ArrowLeft } from 'lucide-react'
import { getSession } from "@/lib/session"

export default function AdminUsersPage() {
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
  const usuarios = [
    { id: 2, nombre: "Juan Pérez", email: "juan.perez@company.com", rol: "EMPLEADO", cursosActivos: 3, cursosCompletados: 12, promedio: 92 },
    { id: 3, nombre: "María González", email: "maria.gonzalez@company.com", rol: "EMPLEADO", cursosActivos: 5, cursosCompletados: 8, promedio: 88 },
    { id: 4, nombre: "Carlos López", email: "carlos.lopez@company.com", rol: "EMPLEADO", cursosActivos: 2, cursosCompletados: 15, promedio: 95 },
    { id: 5, nombre: "Ana Martínez", email: "ana.martinez@company.com", rol: "EMPLEADO", cursosActivos: 4, cursosCompletados: 10, promedio: 87 },
    { id: 6, nombre: "Pedro García", email: "pedro.garcia@company.com", rol: "EMPLEADO", cursosActivos: 1, cursosCompletados: 18, promedio: 91 }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/admin">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Dashboard
          </Button>
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
          <p className="text-muted-foreground mt-1">
            Lista de empleados registrados en la plataforma
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar usuarios por nombre o email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Users List */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios ({usuarios.length})</CardTitle>
            <CardDescription>Click en un usuario para ver su progreso detallado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {usuarios.map((usuario) => (
                <Link key={usuario.id} href={`/admin/users/${usuario.id}`}>
                  <div className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{usuario.nombre}</h3>
                        <Badge variant="outline" className="text-xs">{usuario.rol}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{usuario.email}</p>
                    </div>
                    <div className="flex gap-8 text-center">
                      <div>
                        <div className="text-lg font-semibold">{usuario.cursosActivos}</div>
                        <div className="text-xs text-muted-foreground">Activos</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{usuario.cursosCompletados}</div>
                        <div className="text-xs text-muted-foreground">Completados</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-primary">{usuario.promedio}%</div>
                        <div className="text-xs text-muted-foreground">Promedio</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
