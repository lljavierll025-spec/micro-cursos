import { NextResponse } from "next/server";
import {
  obtenerEstadisticasAdmin,
  obtenerCursosPopulares,
  obtenerActividadReciente,
} from "@/lib/actions/admin.actions";
import { obtenerUsuarios } from "@/lib/actions/usuarios.actions";

type Estadisticas = {
  totalUsuarios: number;
  totalCursos: number;
  totalInscripciones: number;
  promedioGeneral: number;
};

export async function GET() {
  const [estadisticasResult, cursosResult, actividadResult, usuariosResult] =
    await Promise.all([
      obtenerEstadisticasAdmin(),
      obtenerCursosPopulares(4),
      obtenerActividadReciente(5),
      obtenerUsuarios(),
    ]);

  let stats: Estadisticas = {
    totalUsuarios: 0,
    totalCursos: 0,
    totalInscripciones: 0,
    promedioGeneral: 0,
  };

  if (estadisticasResult.success) {
    stats = estadisticasResult.estadisticas as Estadisticas;
  }

  const cursosPopulares =
    (cursosResult.success
      ? ((cursosResult.cursos as Array<any> | undefined) ?? []).map((c) => ({
          idCurso: c.idCurso,
          titulo: c.titulo,
          descripcion: c.descripcion ?? null,
          totalInscripciones:
            c._count?.inscripciones ?? c.totalInscripciones ?? 0,
          completados: c.completados ?? c._count?.completados ?? 0,
          totalLecciones: c.totalLecciones ?? c._count?.lecciones ?? 0,
        }))
      : []) ?? [];

  const actividadReciente =
    actividadResult.success && Array.isArray(actividadResult.actividad)
      ? actividadResult.actividad.map((registro: any) => {
          const usuarioNombre =
            [registro.usuario?.nombre, registro.usuario?.apellido]
              .filter(Boolean)
              .join(" ") || "Usuario";

          const cursoTitulo = registro.cuestionario?.leccion?.curso?.titulo;
          const leccionTitulo = registro.cuestionario?.leccion?.titulo;
          const quizTitulo = registro.cuestionario?.titulo;
          const accion =
            [cursoTitulo, leccionTitulo, quizTitulo]
              .filter(Boolean)
              .join(" - ") || "Actividad de cuestionario";

          return {
            usuario: usuarioNombre,
            accion,
            porcentaje: Number(registro.porcentaje ?? 0),
          };
        })
      : [];

  const usuariosRecientes =
    usuariosResult.success && Array.isArray(usuariosResult.usuarios)
      ? (usuariosResult.usuarios as Array<any>).slice(0, 5)
      : [];

  const tasaCompletacion =
    cursosPopulares.length > 0
      ? (cursosPopulares.reduce((sum: number, curso: any) => {
          const rate =
            curso.totalInscripciones > 0
              ? curso.completados / curso.totalInscripciones
              : 0;
          return sum + rate;
        }, 0) /
          cursosPopulares.length) *
        100
      : 0;

  return NextResponse.json({
    stats,
    cursosPopulares,
    actividadReciente,
    usuariosRecientes,
    tasaCompletacion,
  });
}
