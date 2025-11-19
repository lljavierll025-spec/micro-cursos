"use server";

import { prisma } from "@/lib/prisma";
import { Decimal } from "@prisma/client/runtime/library";

// Iniciar intento de cuestionario
export async function iniciarIntentoCuestionario(
  usuarioId: number,
  cuestionarioId: number
) {
  try {
    // Verificar intentos previos
    const intentosPrevios = await prisma.intentoCuestionario.count({
      where: {
        usuarioId,
        cuestionarioId,
      },
    });

    const cuestionario = await prisma.cuestionario.findUnique({
      where: { idCuestionario: cuestionarioId },
    });

    if (!cuestionario) {
      return { success: false, error: "Cuestionario no encontrado" };
    }

    if (intentosPrevios >= cuestionario.intentosPermitidos) {
      return {
        success: false,
        error: "Has alcanzado el límite de intentos para este cuestionario",
      };
    }

    const intento = await prisma.intentoCuestionario.create({
      data: {
        usuarioId,
        cuestionarioId,
        numeroIntento: intentosPrevios + 1,
      },
    });

    return { success: true, intento };
  } catch (error) {
    console.error("[v0] Error en iniciarIntentoCuestionario:", error);
    return { success: false, error: "Error al iniciar intento" };
  }
}

// Enviar respuestas y calificar cuestionario
export async function enviarRespuestasCuestionario(
  intentoId: number,
  respuestas: Array<{
    preguntaId: number;
    opcionId?: number;
    respuestaTexto?: string;
  }>
) {
  try {
    const intento = await prisma.intentoCuestionario.findUnique({
      where: { idIntentoCuestionario: intentoId },
      include: {
        cuestionario: {
          include: {
            preguntas: {
              include: {
                opciones: true,
              },
            },
          },
        },
      },
    });

    if (!intento) {
      return { success: false, error: "Intento no encontrado" };
    }

    let puntajeObtenido = 0;
    let puntajeTotal = 0;

    // Procesar cada respuesta
    for (const respuesta of respuestas) {
      const pregunta = intento.cuestionario.preguntas.find(
        (p) => p.idPreguntaCuestionario === respuesta.preguntaId
      );

      if (!pregunta) continue;

      puntajeTotal += Number(pregunta.puntos);

      let esCorrecta = false;
      let puntosObtenidos = 0;

      if (respuesta.opcionId) {
        const opcionSeleccionada = pregunta.opciones.find(
          (o) => o.idOpcion === respuesta.opcionId
        );
        if (opcionSeleccionada?.esCorrecta) {
          esCorrecta = true;
          puntosObtenidos = Number(pregunta.puntos);
          puntajeObtenido += puntosObtenidos;
        }
      }

      // Guardar respuesta
      await prisma.respuestaCuestionario.create({
        data: {
          intentoId,
          preguntaId: respuesta.preguntaId,
          opcionId: respuesta.opcionId,
          respuestaTexto: respuesta.respuestaTexto,
          esCorrecta,
          puntosObtenidos,
        },
      });
    }

    // Calcular porcentaje
    const porcentaje =
      puntajeTotal > 0 ? (puntajeObtenido / puntajeTotal) * 100 : 0;
    const aprobado =
      porcentaje >= Number(intento.cuestionario.puntajeAprobacion);

    // Actualizar intento
    const intentoActualizado = await prisma.intentoCuestionario.update({
      where: { idIntentoCuestionario: intentoId },
      data: {
        fechaFinalizacion: new Date(),
        puntajeObtenido: new Decimal(puntajeObtenido),
        puntajeTotal: new Decimal(puntajeTotal),
        porcentaje: new Decimal(porcentaje),
        aprobado,
      },
    });

    // Si aprobó, marcar la lección como completada
    if (aprobado) {
      const { marcarLeccionCompletada } = await import("./progreso.actions");
      await marcarLeccionCompletada(
        intento.usuarioId,
        intento.cuestionario.leccionId
      );
    }

    return {
      success: true,
      intento: intentoActualizado,
      puntajeObtenido,
      puntajeTotal,
      porcentaje,
      aprobado,
    };
  } catch (error) {
    console.error("[v0] Error en enviarRespuestasCuestionario:", error);
    return { success: false, error: "Error al enviar respuestas" };
  }
}

// Crear intento y enviar respuestas en una sola llamada
export async function crearIntento(
  usuarioId: number,
  cuestionarioId: number,
  respuestas: Array<{
    preguntaId: number;
    opcionSeleccionadaId: number;
  }>
) {
  try {
    const intentosPrevios = await prisma.intentoCuestionario.count({
      where: {
        usuarioId,
        cuestionarioId,
      },
    });

    const cuestionario = await prisma.cuestionario.findUnique({
      where: { idCuestionario: cuestionarioId },
      include: {
        preguntas: {
          include: {
            opciones: true,
          },
        },
      },
    });

    if (!cuestionario) {
      return { success: false, error: "Cuestionario no encontrado" };
    }

    if (intentosPrevios >= cuestionario.intentosPermitidos) {
      return {
        success: false,
        error: "Has alcanzado el límite de intentos para este cuestionario",
      };
    }

    // Create attempt
    const intento = await prisma.intentoCuestionario.create({
      data: {
        usuarioId,
        cuestionarioId,
        numeroIntento: intentosPrevios + 1,
      },
    });

    let puntajeObtenido = 0;
    let puntajeTotal = 0;
    let respuestasCorrectas = 0;

    // Process each answer
    for (const respuesta of respuestas) {
      const pregunta = cuestionario.preguntas.find(
        (p) => p.idPreguntaCuestionario === respuesta.preguntaId
      );

      if (!pregunta) continue;

      puntajeTotal += Number(pregunta.puntos);

      let esCorrecta = false;
      let puntosObtenidos = 0;

      const opcionSeleccionada = pregunta.opciones.find(
        (o) => o.idOpcion === respuesta.opcionSeleccionadaId
      );

      if (opcionSeleccionada?.esCorrecta) {
        esCorrecta = true;
        puntosObtenidos = Number(pregunta.puntos);
        puntajeObtenido += puntosObtenidos;
        respuestasCorrectas++;
      }

      // Save answer
      await prisma.respuestaCuestionario.create({
        data: {
          intentoId: intento.idIntentoCuestionario,
          preguntaId: respuesta.preguntaId,
          opcionId: respuesta.opcionSeleccionadaId,
          esCorrecta,
          puntosObtenidos,
        },
      });
    }

    // Calculate percentage
    const porcentaje =
      puntajeTotal > 0 ? (puntajeObtenido / puntajeTotal) * 100 : 0;
    const aprobado = porcentaje >= Number(cuestionario.puntajeAprobacion);

    // Update attempt
    await prisma.intentoCuestionario.update({
      where: { idIntentoCuestionario: intento.idIntentoCuestionario },
      data: {
        fechaFinalizacion: new Date(),
        puntajeObtenido: new Decimal(puntajeObtenido),
        puntajeTotal: new Decimal(puntajeTotal),
        porcentaje: new Decimal(porcentaje),
        aprobado,
      },
    });

    // If passed, mark lesson as completed
    if (aprobado) {
      const { marcarLeccionCompletada } = await import("./progreso.actions");
      await marcarLeccionCompletada(usuarioId, cuestionario.leccionId);
    }

    return {
      success: true,
      data: {
        puntajeObtenido,
        puntajeTotal,
        porcentaje: Math.round(porcentaje),
        aprobado,
        respuestasCorrectas,
      },
    };
  } catch (error) {
    console.error("[v0] Error en crearIntento:", error);
    return { success: false, error: "Error al procesar intento" };
  }
}

// Obtener intentos de un usuario en un cuestionario
export async function obtenerIntentosCuestionario(
  usuarioId: number,
  cuestionarioId: number
) {
  try {
    const intentos = await prisma.intentoCuestionario.findMany({
      where: {
        usuarioId,
        cuestionarioId,
      },
      include: {
        respuestas: {
          include: {
            pregunta: true,
            opcion: true,
          },
        },
      },
      orderBy: { fechaInicio: "desc" },
    });

    return { success: true, data: intentos };
  } catch (error) {
    console.error("[v0] Error en obtenerIntentosCuestionario:", error);
    return { success: false, error: "Error al obtener intentos" };
  }
}

// Obtener detalle de un intento específico
export async function obtenerDetalleIntento(intentoId: number) {
  try {
    const intento = await prisma.intentoCuestionario.findUnique({
      where: { idIntentoCuestionario: intentoId },
      include: {
        cuestionario: {
          include: {
            leccion: {
              include: {
                curso: true,
              },
            },
          },
        },
        respuestas: {
          include: {
            pregunta: {
              include: {
                opciones: true,
              },
            },
            opcion: true,
          },
        },
      },
    });

    if (!intento) {
      return { success: false, error: "Intento no encontrado" };
    }

    return { success: true, data: intento };
  } catch (error) {
    console.error("[v0] Error en obtenerDetalleIntento:", error);
    return { success: false, error: "Error al obtener detalle del intento" };
  }
}
