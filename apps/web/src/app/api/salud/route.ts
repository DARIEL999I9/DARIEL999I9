import { db } from "@/lib/db";

/**
 * Verificacion de salud del sistema.
 *
 * Confirma que la aplicacion arranco y que la base de datos responde.
 * Se usa en despliegues y monitoreo (Fase 11).
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const inicio = Date.now();

  try {
    await db.$queryRaw`SELECT 1`;

    return Response.json({
      estado: "ok",
      baseDeDatos: "conectada",
      milisegundos: Date.now() - inicio,
    });
  } catch (error) {
    return Response.json(
      {
        estado: "error",
        baseDeDatos: "sin conexion",
        detalle: error instanceof Error ? error.message : "desconocido",
      },
      { status: 503 },
    );
  }
}
