import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { leerEntorno } from "@/lib/env";

/**
 * Cliente unico de base de datos.
 *
 * En desarrollo Next.js recarga los modulos en caliente; sin este cache
 * global se abriria una conexion nueva en cada recarga hasta agotar el
 * limite de PostgreSQL.
 *
 * AVISO (Fase 1): a partir del nucleo multi-empresa, ninguna consulta puede
 * ejecutarse sin contexto de negocio (tenant). El acceso directo a este
 * cliente quedara restringido a la capa que fija ese contexto.
 */
const globalConPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function crearCliente(): PrismaClient {
  const entorno = leerEntorno();
  const adaptador = new PrismaPg({ connectionString: entorno.DATABASE_URL });
  return new PrismaClient({ adapter: adaptador });
}

export const db = globalConPrisma.prisma ?? crearCliente();

if (process.env.NODE_ENV !== "production") {
  globalConPrisma.prisma = db;
}
