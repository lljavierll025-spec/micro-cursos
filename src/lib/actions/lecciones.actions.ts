"use server";

import { prisma } from "@/lib/prisma";

// Obtener lecciones por curso
export async function obtenerLeccionesPorCurso(cursoId: number) {
  try {
    const lecciones = await prisma.leccion.findMany({
      where: { cursoId, activa: true },
      include: {
        materialesTexto: {
          orderBy: { orden: "asc" },
        },
        materialesVideo: {
          orderBy: { orden: "asc" },
        },
        cuestionarios: {
          include: {
            _count: {
              select: {
                preguntas: true,
              },
            },
          },
        },
      },
      orderBy: { orden: "asc" },
    });
    return { success: true, data: lecciones };
  } catch (error) {
    console.error("[v0] Error en obtenerLeccionesPorCurso:", error);
    return { success: false, error: "Error al obtener lecciones" };
  }
}

// Obtener lección por ID
export async function obtenerLeccionPorId(idLeccion: number) {
  try {
    const leccion = await prisma.leccion.findUnique({
      where: { idLeccion },
      include: {
        curso: true,
        materialesTexto: {
          orderBy: { orden: "asc" },
        },
        materialesVideo: {
          orderBy: { orden: "asc" },
        },
        cuestionarios: {
          include: {
            preguntas: {
              include: {
                opciones: {
                  orderBy: { orden: "asc" },
                },
              },
              orderBy: { orden: "asc" },
            },
          },
        },
      },
    });

    if (!leccion) {
      return { success: false, error: "Lección no encontrada" };
    }

    // Build simplified structure with first video or text material
    const urlVideo = leccion.materialesVideo[0]?.urlVideo;
    const contenidoTexto = leccion.materialesTexto[0]?.contenido;
    const tipoContenido = urlVideo ? "VIDEO" : "TEXTO";
    const duracionMinutos = leccion.duracion || 10;

    const leccionSimplificada = {
      ...leccion,
      urlVideo,
      contenidoTexto,
      tipoContenido,
      duracionMinutos,
    };

    return { success: true, data: leccionSimplificada };
  } catch (error) {
    console.error("[v0] Error en obtenerLeccionPorId:", error);
    return { success: false, error: "Error al obtener lección" };
  }
}

// Crear lección
export async function crearLeccion(data: {
  titulo: string;
  descripcion?: string;
  orden: number;
  duracion?: number;
  cursoId: number;
}) {
  try {
    const leccion = await prisma.leccion.create({
      data,
    });
    return { success: true, data: leccion };
  } catch (error) {
    console.error("[v0] Error en crearLeccion:", error);
    return { success: false, error: "Error al crear lección" };
  }
}

// Actualizar lección
export async function actualizarLeccion(
  idLeccion: number,
  data: {
    titulo?: string;
    descripcion?: string;
    orden?: number;
    duracion?: number;
    activa?: boolean;
  }
) {
  try {
    const leccion = await prisma.leccion.update({
      where: { idLeccion },
      data,
    });
    return { success: true, data: leccion };
  } catch (error) {
    console.error("[v0] Error en actualizarLeccion:", error);
    return { success: false, error: "Error al actualizar lección" };
  }
}

// Eliminar lección (soft delete)
export async function eliminarLeccion(idLeccion: number) {
  try {
    const leccion = await prisma.leccion.update({
      where: { idLeccion },
      data: { activa: false },
    });
    return { success: true, data: leccion };
  } catch (error) {
    console.error("[v0] Error en eliminarLeccion:", error);
    return { success: false, error: "Error al eliminar lección" };
  }
}

// Agregar material de texto a lección
export async function agregarMaterialTexto(data: {
  contenido: string;
  orden: number;
  leccionId: number;
}) {
  try {
    const material = await prisma.materialTexto.create({
      data,
    });
    return { success: true, data: material };
  } catch (error) {
    console.error("[v0] Error en agregarMaterialTexto:", error);
    return { success: false, error: "Error al agregar material de texto" };
  }
}

// Agregar material de video a lección
export async function agregarMaterialVideo(data: {
  urlVideo: string;
  titulo?: string;
  descripcion?: string;
  duracion?: number;
  orden: number;
  leccionId: number;
}) {
  try {
    const material = await prisma.materialVideo.create({
      data,
    });
    return { success: true, data: material };
  } catch (error) {
    console.error("[v0] Error en agregarMaterialVideo:", error);
    return { success: false, error: "Error al agregar material de video" };
  }
}

// Actualizar material de texto
export async function actualizarMaterialTexto(
  idMaterialTexto: number,
  data: {
    contenido?: string;
    orden?: number;
  }
) {
  try {
    const material = await prisma.materialTexto.update({
      where: { idMaterialTexto },
      data,
    });
    return { success: true, data: material };
  } catch (error) {
    console.error("[v0] Error en actualizarMaterialTexto:", error);
    return { success: false, error: "Error al actualizar material de texto" };
  }
}

// Eliminar material de texto
export async function eliminarMaterialTexto(idMaterialTexto: number) {
  try {
    await prisma.materialTexto.delete({
      where: { idMaterialTexto },
    });
    return { success: true, data: null };
  } catch (error) {
    console.error("[v0] Error en eliminarMaterialTexto:", error);
    return { success: false, error: "Error al eliminar material de texto" };
  }
}
