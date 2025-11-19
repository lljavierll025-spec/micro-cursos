import { PrismaClient, Rol, NivelCurso, EstadoInscripcion, TipoPregunta } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de desarrollo...');

  // ---------------------------
  // 1. Crear usuarios
  // ---------------------------
  const password = await bcrypt.hash('123456', 10);

  const admin = await prisma.usuario.create({
    data: {
      nombre: 'Admin',
      apellido: 'Principal',
      email: 'admin@demo.com',
      passwordHash: password,
      rol: Rol.administrador,
    },
  });

  const user1 = await prisma.usuario.create({
    data: {
      nombre: 'Carlos',
      apellido: 'Gómez',
      email: 'carlos@demo.com',
      passwordHash: password,
      rol: Rol.empleado,
    },
  });

  const user2 = await prisma.usuario.create({
    data: {
      nombre: 'Ana',
      apellido: 'López',
      email: 'ana@demo.com',
      passwordHash: password,
      rol: Rol.empleado,
    },
  });

  const user3 = await prisma.usuario.create({
    data: {
      nombre: 'Luis',
      apellido: 'Mendoza',
      email: 'luis@demo.com',
      passwordHash: password,
      rol: Rol.empleado,
    },
  });

  console.log('Usuarios creados');

  // ---------------------------
  // 2. Crear cursos
  // ---------------------------
  const curso1 = await prisma.curso.create({
    data: {
      titulo: 'Introducción al Microaprendizaje',
      descripcion: 'Conceptos básicos y fundamentos del microaprendizaje.',
      nivel: NivelCurso.basico,
      activo: true,
    },
  });

  const curso2 = await prisma.curso.create({
    data: {
      titulo: 'Productividad en el Trabajo',
      descripcion: 'Cómo organizar tu día para ser más productivo.',
      nivel: NivelCurso.intermedio,
      activo: true,
    },
  });

  console.log('Cursos creados');

  // ---------------------------
  // 3. Crear lecciones
  // ---------------------------
  const leccion1 = await prisma.leccion.create({
    data: {
      titulo: '¿Qué es el microaprendizaje?',
      descripcion: 'Definición y ejemplos.',
      orden: 1,
      cursoId: curso1.idCurso,
    },
  });

  const leccion2 = await prisma.leccion.create({
    data: {
      titulo: 'Ejemplos prácticos',
      descripcion: 'Microaprendizaje en entornos reales.',
      orden: 2,
      cursoId: curso1.idCurso,
    },
  });

  const leccion3 = await prisma.leccion.create({
    data: {
      titulo: 'Gestión del tiempo',
      descripcion: 'Prioriza y organiza tus actividades.',
      orden: 1,
      cursoId: curso2.idCurso,
    },
  });

  console.log('Lecciones creadas');

  // ---------------------------
  // 4. Material de texto
  // ---------------------------
  await prisma.materialTexto.createMany({
    data: [
      {
        contenido: 'El microaprendizaje es una estrategia basada en contenidos breves...',
        orden: 1,
        leccionId: leccion1.idLeccion,
      },
      {
        contenido: 'Ejemplo: videos cortos, quizzes rápidos...',
        orden: 2,
        leccionId: leccion1.idLeccion,
      },
      {
        contenido: 'Para gestionar mejor tu tiempo, prioriza tus tareas importantes...',
        orden: 1,
        leccionId: leccion3.idLeccion,
      },
    ],
  });

  console.log('Material de texto creado');

  // ---------------------------
  // 5. Material de video
  // ---------------------------
  await prisma.materialVideo.createMany({
    data: [
      {
        urlVideo: 'https://www.youtube.com/watch?v=video_demo_1',
        titulo: 'Video introducción al microaprendizaje',
        orden: 1,
        leccionId: leccion1.idLeccion,
      },
      {
        urlVideo: 'https://www.youtube.com/watch?v=video_demo_2',
        titulo: 'Ejemplos reales',
        orden: 1,
        leccionId: leccion2.idLeccion,
      },
    ],
  });

  console.log('Material de video creado');

  // ---------------------------
  // 6. Cuestionarios, preguntas y opciones
  // ---------------------------
  const cuestionario1 = await prisma.cuestionario.create({
    data: {
      titulo: 'Quiz introductorio',
      descripcion: 'Evalúa tus conocimientos sobre microaprendizaje.',
      leccionId: leccion1.idLeccion,
      preguntas: {
        create: [
          {
            textoPregunta: '¿Qué caracteriza al microaprendizaje?',
            tipoPregunta: TipoPregunta.opcion_multiple,
            orden: 1,
            opciones: {
              create: [
                { textoOpcion: 'Contenidos largos y complejos', esCorrecta: false, orden: 1 },
                { textoOpcion: 'Contenidos cortos y específicos', esCorrecta: true, orden: 2 },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('Cuestionarios creados');

  // ---------------------------
  // 7. Inscripciones
  // ---------------------------
  await prisma.inscripcion.createMany({
    data: [
      {
        usuarioId: user1.idUsuario,
        cursoId: curso1.idCurso,
        estado: EstadoInscripcion.en_progreso,
      },
      {
        usuarioId: user2.idUsuario,
        cursoId: curso1.idCurso,
        estado: EstadoInscripcion.inscrito,
      },
      {
        usuarioId: user1.idUsuario,
        cursoId: curso2.idCurso,
        estado: EstadoInscripcion.inscrito,
      },
    ],
  });

  console.log('Inscripciones listas');

  // ---------------------------
  // 8. Progreso
  // ---------------------------
  await prisma.progresoLeccion.createMany({
    data: [
      {
        usuarioId: user1.idUsuario,
        leccionId: leccion1.idLeccion,
        completado: true,
        porcentaje: 100,
      },
      {
        usuarioId: user1.idUsuario,
        leccionId: leccion2.idLeccion,
        completado: false,
        porcentaje: 40,
      },
    ],
  });

  console.log('Progresos creados');

  console.log('🌱 Seed completado con éxito!');
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
