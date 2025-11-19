"use server";

import { prisma } from "@/lib/prisma";

export async function marcarLeccionCompletada(
  usuarioId: number,
  leccionId: number,
  tiempoInvertido?: number
) {
  try {
    const progreso = await prisma.progresoLeccion.upsert({
      where: {
        usuarioId_leccionId: {
          usuarioId,
          leccionId,
        },
      },
      update: {
        completado: true,
        fechaCompletado: new Date(),
        tiempoInvertido,
        porcentaje: 100,
      },
      create: {
        usuarioId,
        leccionId,
        completado: true,
        fechaCompletado: new Date(),
        tiempoInvertido,
        porcentaje: 100,
      },
    });

    const leccion = await prisma.leccion.findUnique({
      where: { idLeccion: leccionId },
      select: { cursoId: true },
    });

    if (leccion) {
      const { actualizarProgresoInscripcion } = await import(
        "./inscripciones.actions"
      );
      await actualizarProgresoInscripcion(usuarioId, leccion.cursoId);
    }

    return { success: true, data: progreso };
  } catch (error) {
    console.error("[v0] Error en marcarLeccionCompletada:", error);
    return { success: false, error: "Error al marcar lección como completada" };
  }
}

export async function obtenerProgresoLeccion(
  usuarioId: number,
  leccionId: number
) {
  try {
    const progreso = await prisma.progresoLeccion.findUnique({
      where: {
        usuarioId_leccionId: {
          usuarioId,
          leccionId,
        },
      },
      include: {
        leccion: {
          include: {
            curso: true,
          },
        },
      },
    });

    return { success: true, data: progreso };
  } catch (error) {
    console.error("[v0] Error en obtenerProgresoLeccion:", error);
    return { success: false, error: "Error al obtener progreso" };
  }
}

export async function obtenerProgresoLecciones(
  usuarioId: number,
  cursoId: number
) {
  try {
    const progresos = await prisma.progresoLeccion.findMany({
      where: {
        usuarioId,
        leccion: {
          cursoId,
          activa: true,
        },
      },
      include: {
        leccion: true,
      },
      orderBy: {
        leccion: {
          orden: "asc",
        },
      },
    });

    return { success: true, data: progresos };
  } catch (error) {
    console.error("[v0] Error en obtenerProgresoLecciones:", error);
    return { success: false, error: "Error al obtener progreso del curso" };
  }
}

export async function obtenerEstadisticasUsuario(usuarioId: number) {
  try {
    const [
      totalInscripciones,
      inscripcionesActivas,
      inscripcionesCompletadas,
      leccionesCompletadas,
      tiempoTotalMinutos,
      intentosQuizzes,
    ] = await Promise.all([
      prisma.inscripcion.count({
        where: { usuarioId },
      }),
      prisma.inscripcion.count({
        where: {
          usuarioId,
          estado: "en_progreso",
        },
      }),
      prisma.inscripcion.count({
        where: {
          usuarioId,
          estado: "completado",
        },
      }),
      prisma.progresoLeccion.count({
        where: {
          usuarioId,
          completado: true,
        },
      }),
      prisma.progresoLeccion.aggregate({
        where: {
          usuarioId,
          completado: true,
        },
        _sum: {
          tiempoInvertido: true,
        },
      }),
      prisma.intentoCuestionario.aggregate({
        where: {
          usuarioId,
          fechaFinalizacion: { not: null },
        },
        _avg: {
          porcentaje: true,
        },
      }),
    ]);

    const horasAprendizaje = Math.round(
      (tiempoTotalMinutos._sum.tiempoInvertido || 0) / 60
    );

    const promedioCalificacion = intentosQuizzes._avg.porcentaje
      ? Math.round(intentosQuizzes._avg.porcentaje.toNumber())
      : 0;

    return {
      success: true,
      data: {
        cursosActivos: inscripcionesActivas,
        cursosCompletados: inscripcionesCompletadas,
        horasAprendizaje,
        promedioCalificacion,
        totalInscripciones,
        leccionesCompletadas,
      },
    };
  } catch (error) {
    console.error("[v0] Error en obtenerEstadisticasUsuario:", error);
    return { success: false, error: "Error al obtener estadísticas" };
  }
}
