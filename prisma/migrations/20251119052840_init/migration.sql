-- CreateEnum
CREATE TYPE "Rol" AS ENUM ('empleado', 'administrador');

-- CreateEnum
CREATE TYPE "NivelCurso" AS ENUM ('basico', 'intermedio', 'avanzado');

-- CreateEnum
CREATE TYPE "EstadoInscripcion" AS ENUM ('inscrito', 'en_progreso', 'completado', 'abandonado');

-- CreateEnum
CREATE TYPE "TipoPregunta" AS ENUM ('opcion_multiple', 'verdadero_falso', 'respuesta_corta');

-- CreateTable
CREATE TABLE "usuarios" (
    "id_usuario" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "rol" "Rol" NOT NULL,
    "fecha_registro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "ultimo_acceso" TIMESTAMP(3),

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id_usuario")
);

-- CreateTable
CREATE TABLE "cursos" (
    "id_curso" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "duracion_estimada" INTEGER,
    "nivel" "NivelCurso",
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_actualizacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "imagen_portada" TEXT,

    CONSTRAINT "cursos_pkey" PRIMARY KEY ("id_curso")
);

-- CreateTable
CREATE TABLE "lecciones" (
    "id_leccion" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "orden" INTEGER NOT NULL,
    "duracion" INTEGER,
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_curso" INTEGER NOT NULL,

    CONSTRAINT "lecciones_pkey" PRIMARY KEY ("id_leccion")
);

-- CreateTable
CREATE TABLE "materiales_texto" (
    "id_material_texto" SERIAL NOT NULL,
    "contenido" TEXT NOT NULL,
    "orden" INTEGER NOT NULL,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_leccion" INTEGER NOT NULL,

    CONSTRAINT "materiales_texto_pkey" PRIMARY KEY ("id_material_texto")
);

-- CreateTable
CREATE TABLE "materiales_video" (
    "id_material_video" SERIAL NOT NULL,
    "url_video" TEXT NOT NULL,
    "titulo" TEXT,
    "descripcion" TEXT,
    "duracion" INTEGER,
    "orden" INTEGER NOT NULL,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_leccion" INTEGER NOT NULL,

    CONSTRAINT "materiales_video_pkey" PRIMARY KEY ("id_material_video")
);

-- CreateTable
CREATE TABLE "cuestionarios" (
    "id_cuestionario" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "tiempo_limite" INTEGER,
    "puntaje_aprobacion" DECIMAL(5,2) NOT NULL DEFAULT 70.0,
    "intentos_permitidos" INTEGER NOT NULL DEFAULT 3,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_leccion" INTEGER NOT NULL,

    CONSTRAINT "cuestionarios_pkey" PRIMARY KEY ("id_cuestionario")
);

-- CreateTable
CREATE TABLE "preguntas_cuestionario" (
    "id_pregunta" SERIAL NOT NULL,
    "texto_pregunta" TEXT NOT NULL,
    "tipo_pregunta" "TipoPregunta" NOT NULL,
    "puntos" DECIMAL(5,2) NOT NULL DEFAULT 1.0,
    "orden" INTEGER NOT NULL,
    "id_cuestionario" INTEGER NOT NULL,

    CONSTRAINT "preguntas_cuestionario_pkey" PRIMARY KEY ("id_pregunta")
);

-- CreateTable
CREATE TABLE "opciones_respuesta" (
    "id_opcion" SERIAL NOT NULL,
    "texto_opcion" TEXT NOT NULL,
    "es_correcta" BOOLEAN NOT NULL DEFAULT false,
    "orden" INTEGER NOT NULL,
    "id_pregunta" INTEGER NOT NULL,

    CONSTRAINT "opciones_respuesta_pkey" PRIMARY KEY ("id_opcion")
);

-- CreateTable
CREATE TABLE "inscripciones" (
    "id_inscripcion" SERIAL NOT NULL,
    "fecha_inscripcion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_inicio" TIMESTAMP(3),
    "fecha_completado" TIMESTAMP(3),
    "progreso" DECIMAL(5,2) NOT NULL DEFAULT 0.0,
    "estado" "EstadoInscripcion",
    "id_usuario" INTEGER NOT NULL,
    "id_curso" INTEGER NOT NULL,

    CONSTRAINT "inscripciones_pkey" PRIMARY KEY ("id_inscripcion")
);

-- CreateTable
CREATE TABLE "progreso_lecciones" (
    "id_progreso" SERIAL NOT NULL,
    "completado" BOOLEAN NOT NULL DEFAULT false,
    "fecha_completado" TIMESTAMP(3),
    "tiempo_invertido" INTEGER,
    "porcentaje" DECIMAL(5,2),
    "id_usuario" INTEGER NOT NULL,
    "id_leccion" INTEGER NOT NULL,

    CONSTRAINT "progreso_lecciones_pkey" PRIMARY KEY ("id_progreso")
);

-- CreateTable
CREATE TABLE "intentos_cuestionarios" (
    "id_intento_cuestionario" SERIAL NOT NULL,
    "fecha_inicio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_finalizacion" TIMESTAMP(3),
    "puntaje_obtenido" DECIMAL(5,2),
    "puntaje_total" DECIMAL(5,2),
    "porcentaje" DECIMAL(5,2),
    "aprobado" BOOLEAN,
    "numero_intento" INTEGER NOT NULL DEFAULT 1,
    "id_usuario" INTEGER NOT NULL,
    "id_cuestionario" INTEGER NOT NULL,

    CONSTRAINT "intentos_cuestionarios_pkey" PRIMARY KEY ("id_intento_cuestionario")
);

-- CreateTable
CREATE TABLE "respuestas_cuestionarios" (
    "id_respuesta_cuestionario" SERIAL NOT NULL,
    "respuesta_texto" TEXT,
    "es_correcta" BOOLEAN,
    "puntos_obtenidos" DECIMAL(5,2),
    "id_intento_cuestionario" INTEGER NOT NULL,
    "id_pregunta" INTEGER NOT NULL,
    "id_opcion_seleccionada" INTEGER,

    CONSTRAINT "respuestas_cuestionarios_pkey" PRIMARY KEY ("id_respuesta_cuestionario")
);

-- CreateTable
CREATE TABLE "examenes" (
    "id_examen" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "tiempo_limite" INTEGER,
    "puntaje_aprobacion" DECIMAL(5,2) NOT NULL DEFAULT 70.0,
    "intentos_permitidos" INTEGER NOT NULL DEFAULT 3,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_curso" INTEGER NOT NULL,

    CONSTRAINT "examenes_pkey" PRIMARY KEY ("id_examen")
);

-- CreateTable
CREATE TABLE "preguntas_examen" (
    "id_pregunta_examen" SERIAL NOT NULL,
    "texto_pregunta" TEXT NOT NULL,
    "tipo_pregunta" "TipoPregunta" NOT NULL,
    "puntos" DECIMAL(5,2) NOT NULL DEFAULT 1.0,
    "orden" INTEGER NOT NULL,
    "id_examen" INTEGER NOT NULL,

    CONSTRAINT "preguntas_examen_pkey" PRIMARY KEY ("id_pregunta_examen")
);

-- CreateTable
CREATE TABLE "opciones_respuesta_examen" (
    "id_opcion_examen" SERIAL NOT NULL,
    "texto_opcion" TEXT NOT NULL,
    "es_correcta" BOOLEAN NOT NULL DEFAULT false,
    "orden" INTEGER NOT NULL,
    "id_pregunta_examen" INTEGER NOT NULL,

    CONSTRAINT "opciones_respuesta_examen_pkey" PRIMARY KEY ("id_opcion_examen")
);

-- CreateTable
CREATE TABLE "intentos_examenes" (
    "id_intento_examen" SERIAL NOT NULL,
    "fecha_inicio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_finalizacion" TIMESTAMP(3),
    "puntaje_obtenido" DECIMAL(5,2),
    "puntaje_total" DECIMAL(5,2),
    "porcentaje" DECIMAL(5,2),
    "aprobado" BOOLEAN,
    "numero_intento" INTEGER NOT NULL DEFAULT 1,
    "id_usuario" INTEGER NOT NULL,
    "id_examen" INTEGER NOT NULL,

    CONSTRAINT "intentos_examenes_pkey" PRIMARY KEY ("id_intento_examen")
);

-- CreateTable
CREATE TABLE "respuestas_examenes" (
    "id_respuesta_examen" SERIAL NOT NULL,
    "respuesta_texto" TEXT,
    "es_correcta" BOOLEAN,
    "puntos_obtenidos" DECIMAL(5,2),
    "id_intento_examen" INTEGER NOT NULL,
    "id_pregunta_examen" INTEGER NOT NULL,
    "id_opcion_seleccionada" INTEGER,

    CONSTRAINT "respuestas_examenes_pkey" PRIMARY KEY ("id_respuesta_examen")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- CreateIndex
CREATE UNIQUE INDEX "inscripciones_id_usuario_id_curso_key" ON "inscripciones"("id_usuario", "id_curso");

-- CreateIndex
CREATE UNIQUE INDEX "progreso_lecciones_id_usuario_id_leccion_key" ON "progreso_lecciones"("id_usuario", "id_leccion");

-- AddForeignKey
ALTER TABLE "lecciones" ADD CONSTRAINT "lecciones_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "cursos"("id_curso") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "materiales_texto" ADD CONSTRAINT "materiales_texto_id_leccion_fkey" FOREIGN KEY ("id_leccion") REFERENCES "lecciones"("id_leccion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "materiales_video" ADD CONSTRAINT "materiales_video_id_leccion_fkey" FOREIGN KEY ("id_leccion") REFERENCES "lecciones"("id_leccion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cuestionarios" ADD CONSTRAINT "cuestionarios_id_leccion_fkey" FOREIGN KEY ("id_leccion") REFERENCES "lecciones"("id_leccion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "preguntas_cuestionario" ADD CONSTRAINT "preguntas_cuestionario_id_cuestionario_fkey" FOREIGN KEY ("id_cuestionario") REFERENCES "cuestionarios"("id_cuestionario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "opciones_respuesta" ADD CONSTRAINT "opciones_respuesta_id_pregunta_fkey" FOREIGN KEY ("id_pregunta") REFERENCES "preguntas_cuestionario"("id_pregunta") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inscripciones" ADD CONSTRAINT "inscripciones_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuarios"("id_usuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inscripciones" ADD CONSTRAINT "inscripciones_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "cursos"("id_curso") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progreso_lecciones" ADD CONSTRAINT "progreso_lecciones_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuarios"("id_usuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progreso_lecciones" ADD CONSTRAINT "progreso_lecciones_id_leccion_fkey" FOREIGN KEY ("id_leccion") REFERENCES "lecciones"("id_leccion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "intentos_cuestionarios" ADD CONSTRAINT "intentos_cuestionarios_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuarios"("id_usuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "intentos_cuestionarios" ADD CONSTRAINT "intentos_cuestionarios_id_cuestionario_fkey" FOREIGN KEY ("id_cuestionario") REFERENCES "cuestionarios"("id_cuestionario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "respuestas_cuestionarios" ADD CONSTRAINT "respuestas_cuestionarios_id_intento_cuestionario_fkey" FOREIGN KEY ("id_intento_cuestionario") REFERENCES "intentos_cuestionarios"("id_intento_cuestionario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "respuestas_cuestionarios" ADD CONSTRAINT "respuestas_cuestionarios_id_pregunta_fkey" FOREIGN KEY ("id_pregunta") REFERENCES "preguntas_cuestionario"("id_pregunta") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "respuestas_cuestionarios" ADD CONSTRAINT "respuestas_cuestionarios_id_opcion_seleccionada_fkey" FOREIGN KEY ("id_opcion_seleccionada") REFERENCES "opciones_respuesta"("id_opcion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "examenes" ADD CONSTRAINT "examenes_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "cursos"("id_curso") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "preguntas_examen" ADD CONSTRAINT "preguntas_examen_id_examen_fkey" FOREIGN KEY ("id_examen") REFERENCES "examenes"("id_examen") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "opciones_respuesta_examen" ADD CONSTRAINT "opciones_respuesta_examen_id_pregunta_examen_fkey" FOREIGN KEY ("id_pregunta_examen") REFERENCES "preguntas_examen"("id_pregunta_examen") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "intentos_examenes" ADD CONSTRAINT "intentos_examenes_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuarios"("id_usuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "intentos_examenes" ADD CONSTRAINT "intentos_examenes_id_examen_fkey" FOREIGN KEY ("id_examen") REFERENCES "examenes"("id_examen") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "respuestas_examenes" ADD CONSTRAINT "respuestas_examenes_id_intento_examen_fkey" FOREIGN KEY ("id_intento_examen") REFERENCES "intentos_examenes"("id_intento_examen") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "respuestas_examenes" ADD CONSTRAINT "respuestas_examenes_id_pregunta_examen_fkey" FOREIGN KEY ("id_pregunta_examen") REFERENCES "preguntas_examen"("id_pregunta_examen") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "respuestas_examenes" ADD CONSTRAINT "respuestas_examenes_id_opcion_seleccionada_fkey" FOREIGN KEY ("id_opcion_seleccionada") REFERENCES "opciones_respuesta_examen"("id_opcion_examen") ON DELETE SET NULL ON UPDATE CASCADE;
