'use server'

import { prisma } from '@/lib/prisma'
import { Rol } from '@prisma/client'

type LoginSuccessResponse = {
  success: true
  usuario: {
    idUsuario: number
    nombre: string
    apellido: string
    email: string
    rol: Rol
  }
}

type LoginErrorResponse = {
  success: false
  error: string
}

type LoginResponse = LoginSuccessResponse | LoginErrorResponse

// Login simplificado (sin encriptación real)
export async function loginUsuario(email: string, password: string): Promise<LoginResponse> {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { email },
    })

    if (!usuario) {
      return { success: false, error: 'Usuario no encontrado' }
    }

    // Comparación simple (en producción usar bcrypt)
    if (usuario.passwordHash !== password) {
      return { success: false, error: 'Contraseña incorrecta' }
    }

    if (!usuario.activo) {
      return { success: false, error: 'Usuario inactivo' }
    }

    // Actualizar último acceso
    await prisma.usuario.update({
      where: { idUsuario: usuario.idUsuario },
      data: { ultimoAcceso: new Date() },
    })

    return {
      success: true,
      usuario: {
        idUsuario: usuario.idUsuario,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        rol: usuario.rol,
      },
    }
  } catch (error) {
    console.error('[v0] Error en loginUsuario:', error)
    return { success: false, error: 'Error al iniciar sesión' }
  }
}

// Crear usuario
export async function crearUsuario(data: {
  nombre: string
  apellido: string
  email: string
  password: string
  rol: Rol
}) {
  try {
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email: data.email },
    })

    if (usuarioExistente) {
      return { success: false, error: 'El email ya está registrado' }
    }

    const usuario = await prisma.usuario.create({
      data: {
        nombre: data.nombre,
        apellido: data.apellido,
        email: data.email,
        passwordHash: data.password, // En producción usar bcrypt
        rol: data.rol,
      },
    })

    return { success: true, usuario }
  } catch (error) {
    console.error('[v0] Error en crearUsuario:', error)
    return { success: false, error: 'Error al crear usuario' }
  }
}
