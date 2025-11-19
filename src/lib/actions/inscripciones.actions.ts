"use server";

import { prisma } from "@/lib/prisma";
import { EstadoInscripcion } from "@prisma/client";

// Crear inscripción
export async function crearInscripcion(usuarioId: number, cursoId: number) {
  try {
    const inscripcionExistente = await prisma.inscripcion.findUnique({
      where: {
        usuarioId_cursoId: {
          usuarioId,
          cursoId,
        },
      },
    });

    if (inscripcionExistente) {
      return { success: false, error: "Ya estás inscrito en este curso" };
    }

    const inscripcion = await prisma.inscripcion.create({
      data: {
        usuarioId,
        cursoId,
        estado: EstadoInscripcion.inscrito,
        fechaInicio: new Date(),
      },
    });

    return { success: true, data: inscripcion };
  } catch (error) {
    console.error("[v0] Error en crearInscripcion:", error);
    return { success: false, error: "Error al inscribir al curso" };
  }
}

// Obtener inscripciones de un usuario
export async function obtenerInscripcionesUsuario(usuarioId: number) {
  try {
    const inscripciones = await prisma.inscripcion.findMany({
      where: { usuarioId },
      include: {
        curso: {
          include: {
            lecciones: {
              where: { activa: true },
              orderBy: { orden: "asc" },
            },
          },
        },
      },
      orderBy: { fechaInscripcion: "desc" },
    });

    const inscripcionesConProgreso = inscripciones.map((inscripcion) => {
      const totalLecciones = inscripcion.curso.lecciones.length;
      const porcentajeProgreso =
        typeof inscripcion.progreso === "object" &&
        inscripcion.progreso !== null
          ? Number(inscripcion.progreso)
          : inscripcion.progreso || 0;
      const completado = porcentajeProgreso === 100;

      return {
        ...inscripcion,
        porcentajeProgreso,
        completado,
      };
    });

    return { success: true, data: inscripcionesConProgreso };
  } catch (error) {
    console.error("[v0] Error en obtenerInscripcionesUsuario:", error);
    return { success: false, error: "Error al obtener inscripciones" };
  }
}

// Obtener inscripción específica
export async function obtenerInscripcionUsuarioCurso(
  usuarioId: number,
  cursoId: number
) {
  try {
    const inscripcion = await prisma.inscripcion.findUnique({
      where: {
        usuarioId_cursoId: {
          usuarioId,
          cursoId,
        },
      },
      include: {
        curso: {
          include: {
            lecciones: {
              where: { activa: true },
              orderBy: { orden: "asc" },
              include: {
                progresos: {
                  where: { usuarioId },
                },
              },
            },
          },
        },
      },
    });

    if (!inscripcion) {
      return { success: false, error: "Inscripción no encontrada" };
    }

    return { success: true, data: inscripcion };
  } catch (error) {
    console.error("[v0] Error en obtenerInscripcionUsuarioCurso:", error);
    return { success: false, error: "Error al obtener inscripción" };
  }
}

// Actualizar progreso del curso
export async function actualizarProgresoInscripcion(
  usuarioId: number,
  cursoId: number
) {
  try {
    const totalLecciones = await prisma.leccion.count({
      where: { cursoId, activa: true },
    });

    const leccionesCompletadas = await prisma.progresoLeccion.count({
      where: {
        usuarioId,
        completado: true,
        leccion: {
          cursoId,
          activa: true,
        },
      },
    });

    const progreso =
      totalLecciones > 0 ? (leccionesCompletadas / totalLecciones) * 100 : 0;

    let estado: EstadoInscripcion = EstadoInscripcion.en_progreso;
    if (progreso === 100) {
      estado = EstadoInscripcion.completado;
    } else if (progreso === 0) {
      estado = EstadoInscripcion.inscrito;
    }

    const inscripcion = await prisma.inscripcion.update({
      where: {
        usuarioId_cursoId: {
          usuarioId,
          cursoId,
        },
      },
      data: {
        progreso,
        estado,
        fechaCompletado: progreso === 100 ? new Date() : null,
      },
    });

    return { success: true, data: { inscripcion, progreso } };
  } catch (error) {
    console.error("[v0] Error en actualizarProgresoInscripcion:", error);
    return { success: false, error: "Error al actualizar progreso" };
  }
}
