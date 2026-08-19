# Cuadre

> **Nombre provisional.** Se define en la bitácora de decisiones del
> [Plan Maestro](docs/00-PLAN-MAESTRO.md).

Sistema de punto de venta e inventario para negocios dominicanos.
Multi-empresa (SaaS), multi-sucursal y **offline-first**: el POS sigue
vendiendo cuando se cae el internet.

## Estado

**Fase 0 — Fundamentos: completada.**
Ver el [Plan Maestro](docs/00-PLAN-MAESTRO.md) para el detalle de las 12 fases.

## Requisitos

- Node.js 22 o superior (ver `.nvmrc`)
- Docker (solo para la base de datos local)

## Arrancar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar el entorno
cp apps/web/.env.example apps/web/.env

# 3. Levantar PostgreSQL
npm run db:up

# 4. Crear las tablas
npm run db:migrate

# 5. Arrancar la aplicación
npm run dev
```

Abre <http://localhost:3000>.
La verificación de salud está en <http://localhost:3000/api/salud>.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca la aplicación en modo desarrollo |
| `npm run build` | Compila para producción |
| `npm run verificar` | Corre lint, tipos y pruebas (lo mismo que CI) |
| `npm run test` | Solo las pruebas |
| `npm run db:up` / `db:down` | Levanta / apaga PostgreSQL local |
| `npm run db:migrate` | Aplica cambios del esquema a la base de datos |
| `npm run db:studio` | Abre el explorador visual de la base de datos |

## Estructura

```
.
├─ apps/web/            Aplicación web (Next.js)
│   ├─ prisma/          Esquema y migraciones de base de datos
│   └─ src/
│       ├─ app/         Páginas y rutas
│       ├─ config/      Marca y constantes fiscales
│       └─ lib/         Utilidades base (dinero, entorno, base de datos)
├─ docs/                Plan maestro, glosario y documentación por fase
└─ .github/workflows/   Verificaciones automáticas
```

## Reglas del proyecto

Cuatro reglas que no se negocian. Romperlas produce errores caros y difíciles
de detectar:

1. **El dinero se maneja en centavos, con enteros.** Nunca en decimales de
   punto flotante. Ver `src/lib/dinero.ts`.
2. **Los precios se guardan desglosados:** base sin impuesto + ITBIS aparte.
3. **Ninguna consulta se ejecuta sin contexto de negocio** (a partir de la Fase 1).
4. **Los movimientos de inventario son inmutables:** se corrigen con otro
   movimiento, nunca editando o borrando el original.

## Documentación

- [Plan Maestro por fases](docs/00-PLAN-MAESTRO.md)
- [Glosario](docs/02-glosario.md)
- [Referencia DGII / e-CF](docs/01-referencia-dgii-ecf.md) (fuera de alcance, módulo externo)
- [Cierre de la Fase 0](docs/03-fase-0-fundamentos.md)
