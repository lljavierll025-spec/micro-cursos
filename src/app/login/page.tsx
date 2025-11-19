"use client"

import { useState } from "react"
import { useRouter } from 'next/navigation'
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GraduationCap, AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from "@/components/ui/alert"
import { setSession } from "@/lib/session"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Credenciales de prueba
    const testCredentials = [
      { email: "empleado@test.com", password: "empleado123", rol: "EMPLEADO", nombre: "Juan Pérez" },
      { email: "admin@test.com", password: "admin123", rol: "ADMIN", nombre: "María García" }
    ]

    const user = testCredentials.find(
      cred => cred.email === email && cred.password === password
    )

    setTimeout(() => {
      if (user) {
        setSession({
          id: user.rol === "ADMIN" ? 1 : 2,
          nombre: user.nombre,
          email: user.email,
          rol: user.rol
        })
        
        if (user.rol === "ADMIN") {
          router.push("/admin")
        } else {
          router.push("/dashboard")
        }
      } else {
        setError("Credenciales incorrectas")
        setLoading(false)
      }
    }, 500)
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <GraduationCap className="h-8 w-8 text-primary" />
        <span className="text-2xl font-semibold">MicroLearn</span>
      </Link>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Iniciar Sesión</CardTitle>
          <CardDescription>
            Ingresa tus credenciales para acceder a la plataforma
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>
          </form>

          <div className="mt-6 rounded-md bg-muted p-4">
            <p className="text-sm font-medium mb-2">Credenciales de prueba:</p>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div>
                <p className="font-medium text-foreground">Empleado:</p>
                <p>Email: empleado@test.com</p>
                <p>Contraseña: empleado123</p>
              </div>
              <div className="mt-2">
                <p className="font-medium text-foreground">Administrador:</p>
                <p>Email: admin@test.com</p>
                <p>Contraseña: admin123</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
