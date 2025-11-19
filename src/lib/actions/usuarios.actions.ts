'use server'

import { prisma } from '@/lib/prisma'
import { Rol } from '@prisma/client'

// Obtener todos los usuarios
export async function obtenerUsuarios() {
  try {
    const usuarios = await prisma.usuario.findMany({
      orderBy: { fechaRegistro: 'desc' },
      select: {
        idUsuario: true,
        nombre: true,
        apellido: true,
        email: true,
        rol: true,
        fechaRegistro: true,
        activo: true,
        ultimoAcceso: true,
      },
    })
    return { success: true, usuarios }
  } catch (error) {
    console.error('[v0] Error en obtenerUsuarios:', error)
    return { success: false, error: 'Error al obtener usuarios' }
  }
}

// Obtener un usuario por ID con su progreso
export async function obtenerUsuarioPorId(idUsuario: number) {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { idUsuario },
      include: {
        inscripciones: {
          include: {
            curso: true,
          },
        },
        progresosLecciones: {
          include: {
            leccion: {
              include: {
                curso: true,
              },
            },
          },
        },
        intentosCuestionarios: {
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
          },
        },
      },
    })

    if (!usuario) {
      return { success: false, error: 'Usuario no encontrado' }
    }

    return { success: true, usuario }
  } catch (error) {
    console.error('[v0] Error en obtenerUsuarioPorId:', error)
    return { success: false, error: 'Error al obtener usuario' }
  }
}

// Actualizar usuario
export async function actualizarUsuario(
  idUsuario: number,
  data: {
    nombre?: string
    apellido?: string
    email?: string
    rol?: Rol
    activo?: boolean
  }
) {
  try {
    const usuario = await prisma.usuario.update({
      where: { idUsuario },
      data,
    })
    return { success: true, usuario }
  } catch (error) {
    console.error('[v0] Error en actualizarUsuario:', error)
    return { success: false, error: 'Error al actualizar usuario' }
  }
}

// Desactivar usuario
export async function desactivarUsuario(idUsuario: number) {
  try {
    const usuario = await prisma.usuario.update({
      where: { idUsuario },
      data: { activo: false },
    })
    return { success: true, usuario }
  } catch (error) {
    console.error('[v0] Error en desactivarUsuario:', error)
    return { success: false, error: 'Error al desactivar usuario' }
  }
}
