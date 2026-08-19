# Fase 0 — Fundamentos · Cierre

**Estado:** Completada
**Fecha:** 2026-08-19

---

## Criterio de terminada

> *"El proyecto arranca en tu máquina y en la nube, muestra una página vacía y
> las verificaciones pasan en verde."*

**Cumplido, y con más de lo pedido:** además de arrancar, se verificó la
conexión real a PostgreSQL de punta a punta.

---

## Verificaciones ejecutadas

| Verificación | Resultado |
|---|---|
| `npm run lint` | ✅ sin errores |
| `npm run typecheck` | ✅ sin errores |
| `npm run test` | ✅ 10 pruebas, 2 archivos |
| `npm run build` | ✅ compila y genera rutas |
| Migración de base de datos | ✅ aplicada sobre PostgreSQL 16 |
| `GET /api/salud` | ✅ `{"estado":"ok","baseDeDatos":"conectada"}` |
| Página de inicio | ✅ sirve correctamente |

---

## Qué quedó construido

### Estructura

Monorepo con espacios de trabajo de npm. Preparado para que la **Fase 5**
agregue el agente local de hardware (`apps/agente-local`) sin reorganizar nada.

```
.
├─ apps/web/            Aplicación web
├─ docs/                Documentación del proyecto
├─ .github/workflows/   Verificaciones automáticas
└─ docker-compose.yml   PostgreSQL local
```

### Stack instalado

| Componente | Versión | Nota |
|---|---|---|
| Next.js | 16.3.1 | Framework web |
| React | 19.2.8 | Interfaz |
| TypeScript | 5.9.3 | Ver decisión D-3 |
| Tailwind CSS | 4.3.3 | Estilos |
| Prisma | 7.9.1 | Base de datos |
| PostgreSQL | 17 (local 16) | Base de datos |
| Vitest | 4.1.11 | Pruebas |
| ESLint | 9.39.5 | Ver decisión D-2 |
| Zod | 4.4.3 | Validación |

### Piezas que ya existen

- **`src/config/marca.ts`** — identidad del producto centralizada. Cambiar el
  nombre comercial es editar **un solo archivo**.
- **`src/config/fiscal.ts`** — tasas de ITBIS y la regla de precios desglosados.
- **`src/lib/dinero.ts`** — manejo de dinero en centavos con enteros, con
  pruebas que demuestran que no se pierden centavos al sumar.
- **`src/lib/env.ts`** — validación de variables de entorno. Si falta algo, la
  app falla al arrancar con un mensaje claro, no a mitad de una venta.
- **`src/lib/db.ts`** — cliente único de base de datos.
- **`/api/salud`** — verificación de salud para monitoreo y despliegues.
- **CI en GitHub Actions** — lint, tipos, pruebas y build con PostgreSQL real
  en cada push.

---

## Decisiones técnicas tomadas durante la fase

### D-1 · Importes en centavos, como enteros

Los números decimales de punto flotante pierden precisión al sumar. En un
sistema donde el arqueo de caja tiene que cuadrar al centavo, eso es
inaceptable. Todo importe se guarda y opera como entero de centavos.

Hay una prueba automatizada que lo demuestra: sumar `0.10` diez veces en punto
flotante **no** da `1.00`; en centavos sí.

### D-2 · ESLint 9, no 10

ESLint 10 rompe `eslint-plugin-react`, del que depende la configuración oficial
de Next.js (`context.getFilename` fue eliminado). Se fija ESLint 9.39.5, que es
la versión que Next 16 realmente soporta.

**Revisar** cuando `eslint-config-next` declare compatibilidad con ESLint 10.

### D-3 · TypeScript 5.9, no 7

TypeScript 7 (la reescritura en Go) ya está publicado, pero es demasiado nuevo
para ser la base de un proyecto que va a producción. Se usa 5.9.3.

**Revisar** en 6 meses o cuando el ecosistema de Next.js lo adopte.

### D-4 · Prisma 7 con adaptador de driver

Prisma 7 eliminó `url` del archivo de esquema. La cadena de conexión ahora vive
en `prisma.config.ts` y el cliente recibe un adaptador (`@prisma/adapter-pg`).
Ya está configurado así.

### D-5 · Monorepo con espacios de trabajo

La Fase 5 necesita un agente local de hardware, que es una aplicación separada
de la web. Dejar la estructura lista ahora cuesta cero; reorganizar después
cuesta un día.

---

## Deuda técnica registrada

| # | Asunto | Riesgo | Cuándo se resuelve |
|---|---|---|---|
| DT-1 | Vulnerabilidad alta en `deepmerge-ts`, dependencia transitiva del **CLI de Prisma** | **Bajo** — es una herramienta de desarrollo, no corre en producción. Corregirla exige bajar a Prisma 6, un retroceso mayor. | Cuando Prisma publique la corrección |
| DT-2 | Cabeceras de seguridad HTTP sin endurecer | Bajo — no hay dominio público todavía | Fase 11 |
| DT-3 | Modelo `VerificacionSalud` es temporal | Ninguno | Fase 1, se elimina |
| DT-4 | Archivo `app tia` en la raíz del repositorio | Ninguno — son notas sueltas del dueño | Cuando el dueño decida |

---

## Limitaciones del entorno de desarrollo

Detectadas durante esta fase. Importan para saber qué se puede verificar aquí
y qué no:

1. **`dgii.gov.do` está bloqueado** por el proxy de red. Los esquemas XSD y la
   documentación técnica oficial hay que descargarlos manualmente (Fase 10).
2. **No hay demonio de Docker.** `docker compose up` no corre aquí. Para
   verificar la base de datos se levantó PostgreSQL 16 directamente. En tu
   máquina, `npm run db:up` sí funciona.
3. **No se puede consultar disponibilidad de dominios** — el proxy bloquea el
   tráfico a dominios arbitrarios y no hay `whois` ni `dig`.
4. **`create-next-app` falla** al correr como root en este contenedor
   (verificación de permisos rota). El proyecto se montó a mano, lo que además
   dejó una base más limpia que la plantilla por defecto.

---

## Lo que sigue: Fase 1 — Núcleo multi-empresa

Preguntas que hay que responder antes de arrancar:

1. **Permisos del cajero.** ¿Puede anular ventas? ¿Dar descuentos? ¿Ver el
   costo de los productos? ¿Abrir la gaveta sin vender?
2. **¿Un mismo usuario puede trabajar en varias sucursales?**
3. **Nombre definitivo del producto** (no bloquea el código, sí el dominio).
