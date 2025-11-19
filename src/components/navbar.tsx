"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { BookOpen, LayoutDashboard, LogOut, GraduationCap } from "lucide-react";

interface NavbarProps {
  user?: {
    nombre: string;
    rol: "EMPLEADO" | "ADMIN";
  };
}

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();

  if (!user) return null;

  const isAdmin = user.rol === "ADMIN";
  const baseRoute = isAdmin ? "/admin" : "/dashboard";

  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href={baseRoute} className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">MicroLearn</span>
          </Link>

          <div className="flex items-center gap-1">
            {isAdmin ? (
              <>
                <Link href="/admin">
                  <Button
                    variant={pathname === "/admin" ? "secondary" : "ghost"}
                    size="sm"
                  >
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/admin/courses">
                  <Button
                    variant={
                      pathname.startsWith("/admin/courses")
                        ? "secondary"
                        : "ghost"
                    }
                    size="sm"
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    Cursos
                  </Button>
                </Link>
                <Link href="/admin/users">
                  <Button
                    variant={
                      pathname.startsWith("/admin/users")
                        ? "secondary"
                        : "ghost"
                    }
                    size="sm"
                  >
                    Usuarios
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/dashboard">
                  <Button
                    variant={pathname === "/dashboard" ? "secondary" : "ghost"}
                    size="sm"
                  >
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Mi Panel
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button
                    variant={
                      pathname.startsWith("/courses") ? "secondary" : "ghost"
                    }
                    size="sm"
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    Catálogo
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-sm">
            <span className="font-medium">{user.nombre}</span>
            <span className="ml-2 text-xs text-muted-foreground">
              {isAdmin ? "Admin" : "Empleado"}
            </span>
          </div>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Salir
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
