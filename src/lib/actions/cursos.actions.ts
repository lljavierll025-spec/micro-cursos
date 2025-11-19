"use server";

import { prisma } from "@/lib/prisma";
import { NivelCurso } from "@prisma/client";

export async function obtenerCursosActivos() {
  try {
    const cursos = await prisma.curso.findMany({
      where: { activo: true },
      include: {
        lecciones: {
          where: { activa: true },
          orderBy: { orden: "asc" },
        },
        _count: {
          select: {
            inscripciones: true,
            lecciones: true,
          },
        },
      },
      orderBy: { fechaCreacion: "desc" },
    });
    return { success: true, data: cursos };
  } catch (error) {
    console.error("[v0] Error en obtenerCursosActivos:", error);
    return { success: false, error: "Error al obtener cursos" };
  }
}

// Obtener curso por ID
export async function obtenerCursoPorId(idCurso: number) {
  try {
    const curso = await prisma.curso.findUnique({
      where: { idCurso },
      include: {
        lecciones: {
          where: { activa: true },
          orderBy: { orden: "asc" },
          include: {
            cuestionarios: true,
            _count: {
              select: {
                materialesTexto: true,
                materialesVideo: true,
              },
            },
          },
        },
        _count: {
          select: {
            inscripciones: true,
          },
        },
      },
    });

    if (!curso) {
      return { success: false, error: "Curso no encontrado" };
    }

    return { success: true, data: curso };
  } catch (error) {
    console.error("[v0] Error en obtenerCursoPorId:", error);
    return { success: false, error: "Error al obtener curso" };
  }
}

// Crear curso
export async function crearCurso(data: {
  titulo: string;
  descripcion?: string;
  duracionEstimada?: number;
  nivel?: NivelCurso;
  imagenPortada?: string;
}) {
  try {
    const curso = await prisma.curso.create({
      data,
    });
    return { success: true, data: curso };
  } catch (error) {
    console.error("[v0] Error en crearCurso:", error);
    return { success: false, error: "Error al crear curso" };
  }
}

// Actualizar curso
export async function actualizarCurso(
  idCurso: number,
  data: {
    titulo?: string;
    descripcion?: string;
    duracionEstimada?: number;
    nivel?: NivelCurso;
    imagenPortada?: string;
    activo?: boolean;
  }
) {
  try {
    const curso = await prisma.curso.update({
      where: { idCurso },
      data: {
        ...data,
        fechaActualizacion: new Date(),
      },
    });
    return { success: true, data: curso };
  } catch (error) {
    console.error("[v0] Error en actualizarCurso:", error);
    return { success: false, error: "Error al actualizar curso" };
  }
}

// Eliminar curso (soft delete)
export async function eliminarCurso(idCurso: number) {
  try {
    const curso = await prisma.curso.update({
      where: { idCurso },
      data: { activo: false },
    });
    return { success: true, data: curso };
  } catch (error) {
    console.error("[v0] Error en eliminarCurso:", error);
    return { success: false, error: "Error al eliminar curso" };
  }
}

// Obtener estadísticas del curso
export async function obtenerEstadisticasCurso(idCurso: number) {
  try {
    const [inscripciones, promedioPuntaje, tasaCompletado] = await Promise.all([
      prisma.inscripcion.count({
        where: { cursoId: idCurso },
      }),
      prisma.intentoCuestionario.aggregate({
        where: {
          cuestionario: {
            leccion: {
              cursoId: idCurso,
            },
          },
        },
        _avg: {
          porcentaje: true,
        },
      }),
      prisma.inscripcion.aggregate({
        where: { cursoId: idCurso },
        _avg: {
          progreso: true,
        },
      }),
    ]);

    return {
      success: true,
      data: {
        totalInscripciones: inscripciones,
        promedioPuntaje: promedioPuntaje._avg.porcentaje || 0,
        promedioProgreso: tasaCompletado._avg.progreso || 0,
      },
    };
  } catch (error) {
    console.error("[v0] Error en obtenerEstadisticasCurso:", error);
    return { success: false, error: "Error al obtener estadísticas" };
  }
}
