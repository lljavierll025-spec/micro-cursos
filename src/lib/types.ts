export interface Usuario {
  id: number
  nombre: string
  email: string
  rol: 'empleado' | 'administrador'
  creadoEn: Date
  actualizadoEn: Date
}

export interface Curso {
  id: number
  titulo: string
  descripcion: string
  duracionEstimada: number
  nivel: 'basico' | 'intermedio' | 'avanzado'
  activo: boolean
  creadoEn: Date
  actualizadoEn: Date
  _count?: {
    lecciones: number
    inscripciones: number
  }
}

export interface Leccion {
  id: number
  titulo: string
  orden: number
  tipoContenido: 'TEXTO' | 'VIDEO'
  contenidoTexto?: string
  urlVideo?: string
  duracionMinutos: number
  cursoId: number
  curso?: Curso
  cuestionario?: Cuestionario
}

export interface Cuestionario {
  id: number
  titulo: string
  descripcion?: string
  intentosPermitidos: number
  puntajeMinimo: number
  leccionId: number
  leccion?: Leccion
  preguntas?: Pregunta[]
}

export interface Pregunta {
  id: number
  textoPregunta: string
  tipoPregunta: 'MULTIPLE' | 'VERDADERO_FALSO'
  puntaje: number
  orden: number
  cuestionarioId: number
  opciones?: Opcion[]
}

export interface Opcion {
  id: number
  textoOpcion: string
  esCorrecta: boolean
  preguntaId: number
}

export interface Inscripcion {
  id: number
  usuarioId: number
  cursoId: number
  progreso: number
  completado: boolean
  fechaInscripcion: Date
  fechaCompletado?: Date
  usuario?: Usuario
  curso?: Curso
}

export interface ProgresoLeccion {
  id: number
  usuarioId: number
  leccionId: number
  completado: boolean
  tiempoEmpleado: number
  fechaInicio: Date
  fechaCompletado?: Date
}

export interface IntentoCuestionario {
  id: number
  usuarioId: number
  cuestionarioId: number
  puntajeObtenido: number
  aprobado: boolean
  fechaIntento: Date
  respuestas?: any
}
