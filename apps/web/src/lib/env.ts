import { z } from "zod";

/**
 * Validacion de variables de entorno.
 *
 * Si falta una variable o tiene un valor invalido, la aplicacion falla al
 * arrancar con un mensaje claro, en vez de romperse a mitad de una venta.
 */
const esquemaEntorno = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: z
    .string({ error: "DATABASE_URL es obligatoria" })
    .min(1, "DATABASE_URL es obligatoria")
    .refine(
      (valor) => valor.startsWith("postgres://") || valor.startsWith("postgresql://"),
      "DATABASE_URL debe ser una cadena de conexion de PostgreSQL",
    ),
});

export type Entorno = z.infer<typeof esquemaEntorno>;

/** Fuente de configuracion: normalmente `process.env`. */
export type FuenteEntorno = Record<string, string | undefined>;

export function leerEntorno(fuente: FuenteEntorno = process.env): Entorno {
  const resultado = esquemaEntorno.safeParse(fuente);

  if (!resultado.success) {
    const detalles = resultado.error.issues
      .map((problema) => `  - ${problema.path.join(".")}: ${problema.message}`)
      .join("\n");

    throw new Error(
      `Variables de entorno invalidas:\n${detalles}\n\n` +
        "Revisa tu archivo .env. Puedes copiar .env.example como punto de partida.",
    );
  }

  return resultado.data;
}
