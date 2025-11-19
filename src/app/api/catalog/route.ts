import { NextResponse } from "next/server";
import { obtenerCursosActivos } from "@/lib/actions/cursos.actions";
import { obtenerInscripcionesUsuario } from "@/lib/actions/inscripciones.actions";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userIdParam = searchParams.get("userId");
  const usuarioId = userIdParam ? Number(userIdParam) : null;

  if (userIdParam && Number.isNaN(usuarioId)) {
    return NextResponse.json(
      { success: false, error: "El parámetro userId no es válido." },
      { status: 400 }
    );
  }

  const [cursosResult, inscripcionesResult] = await Promise.all([
    obtenerCursosActivos(),
    usuarioId ? obtenerInscripcionesUsuario(usuarioId) : Promise.resolve(null),
  ]);

  const cursos = cursosResult.success ? cursosResult.data ?? [] : [];
  const inscripciones =
    usuarioId && inscripcionesResult && inscripcionesResult.success
      ? inscripcionesResult.data ?? []
      : [];

  if (!cursosResult.success) {
    return NextResponse.json(
      {
        success: false,
        error: cursosResult.error ?? "No fue posible cargar los cursos.",
        cursos: [],
        inscripciones,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    cursos,
    inscripciones,
  });
}
