"use server";

import { prisma } from "@/lib/prisma";
import { TipoPregunta } from "@prisma/client";

// Crear cuestionario
export async function crearCuestionario(data: {
  titulo: string;
  descripcion?: string;
  tiempoLimite?: number;
  puntajeAprobacion?: number;
  intentosPermitidos?: number;
  leccionId: number;
}) {
  try {
    const cuestionario = await prisma.cuestionario.create({
      data: {
        titulo: data.titulo,
        descripcion: data.descripcion,
        tiempoLimite: data.tiempoLimite,
        puntajeAprobacion: data.puntajeAprobacion || 70,
        intentosPermitidos: data.intentosPermitidos || 3,
        leccionId: data.leccionId,
      },
    });
    return { success: true, data: cuestionario };
  } catch (error) {
    console.error("[v0] Error en crearCuestionario:", error);
    return { success: false, error: "Error al crear cuestionario" };
  }
}

// Obtener cuestionario por ID
export async function obtenerCuestionarioPorId(idCuestionario: number) {
  try {
    const cuestionario = await prisma.cuestionario.findUnique({
      where: { idCuestionario },
      include: {
        leccion: {
          include: {
            curso: true,
          },
        },
        preguntas: {
          include: {
            opciones: {
              orderBy: { orden: "asc" },
            },
          },
          orderBy: { orden: "asc" },
        },
      },
    });

    if (!cuestionario) {
      return { success: false, error: "Cuestionario no encontrado" };
    }

    return { success: true, data: cuestionario };
  } catch (error) {
    console.error("[v0] Error en obtenerCuestionarioPorId:", error);
    return { success: false, error: "Error al obtener cuestionario" };
  }
}

export async function obtenerCuestionarioPorLeccion(leccionId: number) {
  try {
    const cuestionario = await prisma.cuestionario.findFirst({
      where: { leccionId },
      include: {
        leccion: true,
        _count: {
          select: {
            preguntas: true,
          },
        },
      },
    });

    if (!cuestionario) {
      return { success: false, error: "Cuestionario no encontrado" };
    }

    return { success: true, data: cuestionario };
  } catch (error) {
    console.error("[v0] Error en obtenerCuestionarioPorLeccion:", error);
    return { success: false, error: "Error al obtener cuestionario" };
  }
}

export async function obtenerPreguntasCuestionario(cuestionarioId: number) {
  try {
    const preguntas = await prisma.preguntaCuestionario.findMany({
      where: { cuestionarioId },
      include: {
        opciones: {
          orderBy: { orden: "asc" },
        },
      },
      orderBy: { orden: "asc" },
    });

    return { success: true, data: preguntas };
  } catch (error) {
    console.error("[v0] Error en obtenerPreguntasCuestionario:", error);
    return { success: false, error: "Error al obtener preguntas" };
  }
}

// Agregar pregunta a cuestionario
export async function agregarPregunta(data: {
  textoPregunta: string;
  tipoPregunta: TipoPregunta;
  puntos?: number;
  orden: number;
  cuestionarioId: number;
  opciones: Array<{
    textoOpcion: string;
    esCorrecta: boolean;
    orden: number;
  }>;
}) {
  try {
    const pregunta = await prisma.preguntaCuestionario.create({
      data: {
        textoPregunta: data.textoPregunta,
        tipoPregunta: data.tipoPregunta,
        puntos: data.puntos || 1,
        orden: data.orden,
        cuestionarioId: data.cuestionarioId,
        opciones: {
          create: data.opciones,
        },
      },
      include: {
        opciones: true,
      },
    });
    return { success: true, data: pregunta };
  } catch (error) {
    console.error("[v0] Error en agregarPregunta:", error);
    return { success: false, error: "Error al agregar pregunta" };
  }
}

// Actualizar pregunta
export async function actualizarPregunta(
  idPreguntaCuestionario: number,
  data: {
    textoPregunta?: string;
    tipoPregunta?: TipoPregunta;
    puntos?: number;
    orden?: number;
  }
) {
  try {
    const pregunta = await prisma.preguntaCuestionario.update({
      where: { idPreguntaCuestionario },
      data,
    });
    return { success: true, data: pregunta };
  } catch (error) {
    console.error("[v0] Error en actualizarPregunta:", error);
    return { success: false, error: "Error al actualizar pregunta" };
  }
}

// Eliminar pregunta
export async function eliminarPregunta(idPreguntaCuestionario: number) {
  try {
    await prisma.opcionRespuesta.deleteMany({
      where: { preguntaId: idPreguntaCuestionario },
    });

    await prisma.preguntaCuestionario.delete({
      where: { idPreguntaCuestionario },
    });

    return { success: true, data: null };
  } catch (error) {
    console.error("[v0] Error en eliminarPregunta:", error);
    return { success: false, error: "Error al eliminar pregunta" };
  }
}

// Obtener cuestionario para resolverlo (sin mostrar respuestas correctas)
export async function obtenerCuestionarioParaResolver(
  idCuestionario: number,
  usuarioId: number
) {
  try {
    // Verificar intentos previos
    const intentosPrevios = await prisma.intentoCuestionario.count({
      where: {
        cuestionarioId: idCuestionario,
        usuarioId,
      },
    });

    const cuestionario = await prisma.cuestionario.findUnique({
      where: { idCuestionario },
      include: {
        preguntas: {
          include: {
            opciones: {
              select: {
                idOpcion: true,
                textoOpcion: true,
                orden: true,
              },
              orderBy: { orden: "asc" },
            },
          },
          orderBy: { orden: "asc" },
        },
      },
    });

    if (!cuestionario) {
      return { success: false, error: "Cuestionario no encontrado" };
    }

    // Verificar si aún tiene intentos disponibles
    if (intentosPrevios >= cuestionario.intentosPermitidos) {
      return {
        success: false,
        error: "Has alcanzado el límite de intentos para este cuestionario",
      };
    }

    return {
      success: true,
      data: cuestionario,
      intentosRestantes: cuestionario.intentosPermitidos - intentosPrevios,
    };
  } catch (error) {
    console.error("[v0] Error en obtenerCuestionarioParaResolver:", error);
    return { success: false, error: "Error al obtener cuestionario" };
  }
}
