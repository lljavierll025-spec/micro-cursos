'use server'

import { prisma } from '@/lib/prisma'

// Obtener estadísticas generales del administrador
export async function obtenerEstadisticasAdmin() {
  try {
    const [totalUsuarios, totalCursos, totalInscripciones, promedioGeneral] =
      await Promise.all([
        // Total de usuarios
        prisma.usuario.count({
          where: { activo: true },
        }),
        // Total de cursos activos
        prisma.curso.count({
          where: { activo: true },
        }),
        // Total de inscripciones
        prisma.inscripcion.count(),
        // Promedio general de cuestionarios
        prisma.intentoCuestionario.aggregate({
          where: {
            fechaFinalizacion: { not: null },
          },
          _avg: {
            porcentaje: true,
          },
        }),
      ])

    return {
      success: true,
      estadisticas: {
        totalUsuarios,
        totalCursos,
        totalInscripciones,
        promedioGeneral: promedioGeneral._avg.porcentaje || 0,
      },
    }
  } catch (error) {
    console.error('[v0] Error en obtenerEstadisticasAdmin:', error)
    return { success: false, error: 'Error al obtener estadísticas' }
  }
}

// Obtener cursos más populares
export async function obtenerCursosPopulares(limite: number = 5) {
  try {
    const cursos = await prisma.curso.findMany({
      where: { activo: true },
      include: {
        _count: {
          select: {
            inscripciones: true,
          },
        },
      },
      orderBy: {
        inscripciones: {
          _count: 'desc',
        },
      },
      take: limite,
    })

    return { success: true, cursos }
  } catch (error) {
    console.error('[v0] Error en obtenerCursosPopulares:', error)
    return { success: false, error: 'Error al obtener cursos populares' }
  }
}

// Obtener usuarios con mejor rendimiento
export async function obtenerMejoresUsuarios(limite: number = 10) {
  try {
    const usuarios = await prisma.usuario.findMany({
      where: {
        activo: true,
        rol: 'empleado',
      },
      include: {
        intentosCuestionarios: {
          where: {
            fechaFinalizacion: { not: null },
          },
          select: {
            porcentaje: true,
          },
        },
        progresosLecciones: {
          where: {
            completado: true,
          },
        },
      },
      take: limite,
    })

    // Calcular promedio de cada usuario
    const usuariosConPromedio = usuarios.map((usuario) => {
      const totalIntentos = usuario.intentosCuestionarios.length
      const sumaPromedios = usuario.intentosCuestionarios.reduce(
        (sum, intento) => sum + Number(intento.porcentaje || 0),
        0
      )
      const promedioQuizzes = totalIntentos > 0 ? sumaPromedios / totalIntentos : 0

      return {
        idUsuario: usuario.idUsuario,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        leccionesCompletadas: usuario.progresosLecciones.length,
        promedioQuizzes,
      }
    })

    // Ordenar por promedio
    usuariosConPromedio.sort((a, b) => b.promedioQuizzes - a.promedioQuizzes)

    return { success: true, usuarios: usuariosConPromedio }
  } catch (error) {
    console.error('[v0] Error en obtenerMejoresUsuarios:', error)
    return { success: false, error: 'Error al obtener mejores usuarios' }
  }
}

// Obtener actividad reciente
export async function obtenerActividadReciente(limite: number = 10) {
  try {
    const actividad = await prisma.intentoCuestionario.findMany({
      where: {
        fechaFinalizacion: { not: null },
      },
      include: {
        usuario: {
          select: {
            nombre: true,
            apellido: true,
          },
        },
        cuestionario: {
          include: {
            leccion: {
              include: {
                curso: {
                  select: {
                    titulo: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        fechaFinalizacion: 'desc',
      },
      take: limite,
    })

    return { success: true, actividad }
  } catch (error) {
    console.error('[v0] Error en obtenerActividadReciente:', error)
    return { success: false, error: 'Error al obtener actividad reciente' }
  }
}

// Obtener reporte de progreso de todos los usuarios en un curso
export async function obtenerReporteProgresoCurso(cursoId: number) {
  try {
    const inscripciones = await prisma.inscripcion.findMany({
      where: { cursoId },
      include: {
        usuario: {
          select: {
            idUsuario: true,
            nombre: true,
            apellido: true,
            email: true,
          },
        },
        curso: {
          select: {
            titulo: true,
          },
        },
      },
    })

    const reporteDetallado = await Promise.all(
      inscripciones.map(async (inscripcion) => {
        const [leccionesCompletadas, intentosQuizzes] = await Promise.all([
          prisma.progresoLeccion.count({
            where: {
              usuarioId: inscripcion.usuarioId,
              completado: true,
              leccion: {
                cursoId,
              },
            },
          }),
          prisma.intentoCuestionario.aggregate({
            where: {
              usuarioId: inscripcion.usuarioId,
              cuestionario: {
                leccion: {
                  cursoId,
                },
              },
              fechaFinalizacion: { not: null },
            },
            _avg: {
              porcentaje: true,
            },
          }),
        ])

        return {
          usuario: inscripcion.usuario,
          fechaInscripcion: inscripcion.fechaInscripcion,
          progreso: Number(inscripcion.progreso),
          estado: inscripcion.estado,
          leccionesCompletadas,
          promedioQuizzes: intentosQuizzes._avg.porcentaje || 0,
        }
      })
    )

    return { success: true, reporte: reporteDetallado }
  } catch (error) {
    console.error('[v0] Error en obtenerReporteProgresoCurso:', error)
    return { success: false, error: 'Error al obtener reporte de progreso' }
  }
}
