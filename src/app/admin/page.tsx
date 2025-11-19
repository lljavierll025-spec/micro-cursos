"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { StatCard } from "@/components/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Users, BookOpen, Award, TrendingUp, Activity } from "lucide-react";
import { getSession } from "@/lib/session";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionUser = getSession();
    if (!sessionUser) {
      router.push("/login");
      return;
    }
    if (sessionUser.rol !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
    setUser(sessionUser);
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-600">
        Cargando...
      </div>
    );
  }

  const stats = {
    totalUsuarios: 342,
    totalCursos: 24,
    cursosActivos: 18,
    tasaCompletacion: 78,
    promedioCalificaciones: 85,
  };

  const cursosPopulares = [
    {
      id: 1,
      titulo: "Fundamentos de UX/UI",
      inscritos: 428,
      promedio: 92,
      completados: 245,
    },
    {
      id: 2,
      titulo: "Bases de Datos SQL",
      inscritos: 503,
      promedio: 88,
      completados: 312,
    },
    {
      id: 3,
      titulo: "Gestión de Proyectos Ágiles",
      inscritos: 312,
      promedio: 90,
      completados: 198,
    },
    {
      id: 4,
      titulo: "Introducción a React",
      inscritos: 245,
      promedio: 87,
      completados: 167,
    },
  ];

  const actividadReciente = [
    {
      usuario: "Carlos López",
      accion: "Completó 'TypeScript Avanzado'",
      tiempo: "Hace 5 minutos",
    },
    {
      usuario: "Ana Martínez",
      accion: "Se inscribió en 'Docker para Desarrolladores'",
      tiempo: "Hace 12 minutos",
    },
    {
      usuario: "Pedro García",
      accion: "Aprobó quiz de 'React Hooks'",
      tiempo: "Hace 25 minutos",
    },
    {
      usuario: "Laura Torres",
      accion: "Completó 'Fundamentos de UX/UI'",
      tiempo: "Hace 1 hora",
    },
    {
      usuario: "Miguel Sánchez",
      accion: "Se inscribió en 'Bases de Datos SQL'",
      tiempo: "Hace 2 horas",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Encabezado */}
        <div className="mb-10 border-b pb-4">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Panel de Administración
          </h1>
          <p className="text-gray-600 mt-1">Visión general de la plataforma</p>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="mb-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          <StatCard
            title="Total Usuarios"
            value={stats.totalUsuarios}
            icon={Users}
            description="Empleados registrados"
            trend={{ value: "12% vs mes anterior", isPositive: true }}
          />
          <StatCard
            title="Total Cursos"
            value={stats.totalCursos}
            icon={BookOpen}
            description={`${stats.cursosActivos} activos`}
          />
          <StatCard
            title="Tasa Completación"
            value={`${stats.tasaCompletacion}%`}
            icon={Award}
            description="Cursos completados"
            trend={{ value: "5% vs mes anterior", isPositive: true }}
          />
          <StatCard
            title="Promedio General"
            value={`${stats.promedioCalificaciones}%`}
            icon={TrendingUp}
            description="Calificaciones"
          />
          <StatCard
            title="Actividad Hoy"
            value="87"
            icon={Activity}
            description="Lecciones completadas"
          />
        </div>

        {/* Grid de contenido */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cursos Populares */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm border border-gray-200">
              <CardHeader className="flex flex-row items-center justify-between bg-white rounded-t-lg border-b border-gray-200">
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    Cursos Más Populares
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Por número de inscritos
                  </CardDescription>
                </div>
                <Link href="/admin/courses">
                  <Button variant="outline" size="sm">
                    Ver Todos
                  </Button>
                </Link>
              </CardHeader>

              <CardContent className="bg-white">
                <div className="space-y-6">
                  {cursosPopulares.map((curso) => (
                    <div key={curso.id}>
                      <div className="mb-2 flex items-center justify-between">
                        <div>
                          <Link href={`/admin/courses/${curso.id}`}>
                            <h3 className="font-medium text-gray-900 hover:text-primary">
                              {curso.titulo}
                            </h3>
                          </Link>
                          <p className="text-sm text-gray-600">
                            {curso.inscritos} inscritos • Promedio:{" "}
                            {curso.promedio}%
                          </p>
                        </div>

                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-800">
                            {curso.completados} completados
                          </div>
                          <div className="text-xs text-gray-500">
                            {Math.round(
                              (curso.completados / curso.inscritos) * 100
                            )}
                            % tasa
                          </div>
                        </div>
                      </div>

                      <Progress
                        value={(curso.completados / curso.inscritos) * 100}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actividad Reciente */}
          <div>
            <Card className="shadow-sm border border-gray-200">
              <CardHeader className="bg-white rounded-t-lg border-b border-gray-200">
                <CardTitle className="text-lg font-semibold text-gray-900">
                  Actividad Reciente
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Últimas acciones de usuarios
                </CardDescription>
              </CardHeader>

              <CardContent className="bg-white">
                <div className="space-y-4">
                  {actividadReciente.map((actividad, index) => (
                    <div
                      key={index}
                      className="border-b border-gray-200 pb-3 last:border-0"
                    >
                      <p className="text-sm font-medium text-gray-900">
                        {actividad.usuario}
                      </p>
                      <p className="text-sm text-gray-600">
                        {actividad.accion}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {actividad.tiempo}
                      </p>
                    </div>
                  ))}
                </div>

                <Link href="/admin/users">
                  <Button variant="outline" className="w-full mt-4" size="sm">
                    Ver Todos los Usuarios
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
