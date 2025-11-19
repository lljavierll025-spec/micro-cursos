"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, ArrowLeft } from "lucide-react";
import { getSession } from "@/lib/session";

export default function AdminCoursesPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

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

  // Datos de ejemplo
  const cursos = [
    {
      id: 1,
      titulo: "Introducción a React",
      nivel: "PRINCIPIANTE",
      lecciones: 8,
      inscritos: 245,
      activo: true,
    },
    {
      id: 2,
      titulo: "TypeScript Avanzado",
      nivel: "AVANZADO",
      lecciones: 10,
      inscritos: 189,
      activo: true,
    },
    {
      id: 3,
      titulo: "Gestión de Proyectos Ágiles",
      nivel: "INTERMEDIO",
      lecciones: 12,
      inscritos: 312,
      activo: true,
    },
    {
      id: 4,
      titulo: "Fundamentos de UX/UI",
      nivel: "PRINCIPIANTE",
      lecciones: 6,
      inscritos: 428,
      activo: true,
    },
    {
      id: 5,
      titulo: "Docker para Desarrolladores",
      nivel: "INTERMEDIO",
      lecciones: 9,
      inscritos: 167,
      activo: true,
    },
    {
      id: 6,
      titulo: "Bases de Datos SQL",
      nivel: "PRINCIPIANTE",
      lecciones: 7,
      inscritos: 503,
      activo: true,
    },
  ];

  const nivelColors = {
    PRINCIPIANTE: "bg-green-500/10 text-green-600",
    INTERMEDIO: "bg-yellow-500/10 text-yellow-600",
    AVANZADO: "bg-red-500/10 text-red-600",
  };

  const filteredCursos = cursos.filter((curso) =>
    curso.titulo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Navegación superior */}
        <Link href="/admin">
          <Button
            variant="ghost"
            className="mb-6 flex items-center gap-2 px-0 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Dashboard
          </Button>
        </Link>

        {/* Encabezado de página */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Gestión de Cursos
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Administra los cursos de la plataforma: estados, niveles y
              desempeño.
            </p>
          </div>
          <Link href="/admin/courses/new">
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Curso
            </Button>
          </Link>
        </div>

        {/* Toolbar de filtros / búsqueda */}
        <Card className="mb-6 border border-gray-200 shadow-sm">
          <CardHeader className="flex flex-col gap-4 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base font-semibold text-gray-900">
                Cursos
              </CardTitle>
              <CardDescription className="text-sm text-gray-600">
                Filtra, busca y gestiona todos los cursos disponibles.
              </CardDescription>
            </div>
            <div className="w-full sm:max-w-xs">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Buscar cursos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 text-sm"
                />
              </div>
            </div>
          </CardHeader>

          {/* Tabla de cursos */}
          <CardContent className="p-0">
            <div className="overflow-hidden rounded-b-lg">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                        Curso
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                        Nivel
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-center text-xs font-medium uppercase tracking-wide text-gray-500">
                        Lecciones
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-center text-xs font-medium uppercase tracking-wide text-gray-500">
                        Inscritos
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                        Estado
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {filteredCursos.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-6 text-center text-sm text-gray-500"
                        >
                          No se encontraron cursos para “{searchQuery}”.
                        </td>
                      </tr>
                    )}

                    {filteredCursos.map((curso) => (
                      <tr
                        key={curso.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-3 align-middle">
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">
                              {curso.titulo}
                            </span>
                            <span className="text-xs text-gray-500">
                              ID: {curso.id}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <Badge
                            className={
                              nivelColors[
                                curso.nivel as keyof typeof nivelColors
                              ] + " border-0 text-[0.7rem] font-medium"
                            }
                          >
                            {curso.nivel}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-center align-middle text-gray-700">
                          {curso.lecciones}
                        </td>
                        <td className="px-4 py-3 text-center align-middle text-gray-700">
                          {curso.inscritos}
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <Badge
                            variant={curso.activo ? "outline" : "secondary"}
                            className={
                              "text-[0.7rem] font-medium " +
                              (curso.activo
                                ? "border-green-500/40 text-green-600"
                                : "border-gray-400 text-gray-700")
                            }
                          >
                            {curso.activo ? "Activo" : "Inactivo"}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <div className="flex justify-end gap-2">
                            <Link href={`/admin/courses/${curso.id}`}>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                              >
                                Ver estadísticas
                              </Button>
                            </Link>
                            <Link href={`/admin/courses/${curso.id}/lessons`}>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                              >
                                Lecciones
                              </Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
