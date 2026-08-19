# Plan Maestro — Sistema de Gestión para Negocios (POS + Inventario)

**Estado:** Fase de planeación
**Última actualización:** 2026-08-19
**Mercado:** República Dominicana

---

## 1. Qué estamos construyendo

Un sistema **web multi-empresa (SaaS)** de punto de venta e inventario para
negocios dominicanos, que funciona **aunque se caiga el internet**.

### Decisiones ya tomadas

| Tema | Decisión |
|---|---|
| Mercado | República Dominicana |
| Modelo de negocio | SaaS — varios negocios usan la misma plataforma |
| Plataforma | Web (navegador), POS instalable como app (PWA) |
| Módulos | POS, Inventario, Facturación interna, Clientes |
| Rubros objetivo | Colmado/minimarket, Farmacia, Retail general, Restaurante |
| Estructura | Multi-sucursal desde el modelo de datos, interfaz simple al inicio |
| Offline | Obligatorio — el POS vende sin internet y sincroniza después |
| Hardware | Impresora térmica 58/80mm, lector de código de barras, gaveta, balanza |
| Facturación electrónica DGII | **FUERA DE ALCANCE** — proyecto separado del dueño |

### Qué NO estamos construyendo (por ahora)

- Generación de XML e-CF, firma digital, tokens DGII, RFCE, certificación CerteCF.
- Contabilidad completa (libro diario, balance general, estado de resultados).
- Nómina / recursos humanos.
- Tienda en línea / e-commerce.
- App móvil nativa (la PWA cubre tablet y celular).

**Importante:** aunque la facturación electrónica está fuera de alcance, el
sistema se diseña **desde el día 1 con el enchufe listo** para recibirla.
Ver Fase 10.

---

## 2. Principio de arquitectura: núcleo + verticales

Marcamos 4 rubros. No son iguales:

```
                    NÚCLEO COMÚN (85% del sistema)
   productos · precios · impuestos · clientes · inventario · almacenes
   venta · caja · pagos · usuarios · roles · reportes · offline · sync
                              |
        +---------------+-----+------+----------------+
        |               |            |                |
   COLMADO         FARMACIA       RETAIL         RESTAURANTE
   granel/peso     lotes          variantes      mesas
   fiao            vencimiento    talla/color    comandas cocina
   combos          presentación   códigos int.   recetas/insumos
                                                 propina 10%
```

- **Colmado + Farmacia + Retail** salen juntos. Comparten casi todo.
- **Restaurante** es casi un segundo producto. Va en su propio bloque, después.

Cada vertical es un **módulo activable por negocio**, no un sistema aparte.

---

## 3. Stack tecnológico recomendado

Elegido bajo la premisa de que el dueño no programa: prioriza que sea
**mantenible, con talento disponible en RD y con un solo lenguaje**.

| Capa | Tecnología | Por qué |
|---|---|---|
| Frontend + Backend | **Next.js + TypeScript** | Un solo lenguaje en todo el proyecto. Menos que aprender, menos que mantener. |
| Base de datos | **PostgreSQL** | Row-Level Security nativa para aislar los datos de cada negocio. Estándar de la industria. |
| Acceso a datos | **Prisma** | El esquema de la base de datos queda escrito en un archivo legible; las migraciones son automáticas. |
| POS offline | **PWA + IndexedDB** | El POS se instala como app, guarda ventas localmente y sincroniza al volver la señal. |
| Autenticación | **Auth.js** con roles | Sesiones, usuarios, permisos por rol. |
| Hardware | **Agente local (Node)** | Puentea el navegador con impresora térmica, gaveta y balanza. |
| Hosting | **Railway / Render / VPS** | Barato al inicio, escalable después. |

### Aislamiento de datos entre negocios

Base de datos compartida con `tenant_id` en cada tabla + **PostgreSQL Row-Level
Security con `FORCE ROW LEVEL SECURITY`**. Es el estándar 2026 y cuesta 3-5x
menos en infraestructura que una base por cliente.

> **Regla no negociable:** ninguna consulta puede ejecutarse sin contexto de
> tenant. Una sola fuga de datos entre negocios mata el producto.

---

## 4. Las fases

Cada fase tiene: **objetivo**, **entregables**, **decisiones que necesito de ti**
y **criterio de terminada**.

> **Regla de trabajo acordada:** al terminar cada fase te presento lo hecho y
> **te pregunto si pasamos a la siguiente**. No avanzo solo.

### Resumen

| # | Fase | Resultado | Depende de |
|---|---|---|---|
| 0 | Fundamentos | Repo, entorno, reglas | — |
| 1 | Núcleo multi-empresa | Login, negocios, sucursales, roles | 0 |
| 2 | Catálogo maestro | Productos, precios, impuestos, clientes | 1 |
| 3 | Inventario | Stock real, compras, ajustes, transferencias | 2 |
| 4 | **POS online** | **Primer sistema vendible** | 3 |
| 5 | Hardware | Ticket impreso, lector, gaveta, balanza | 4 |
| 6 | Offline-first | El POS vende sin internet | 5 |
| 7 | Reportes y cierre | Cierre de caja, ventas, utilidad | 4 |
| 8 | Verticales | Farmacia, retail, colmado | 7 |
| 9 | Capa SaaS | Registro, planes, cobro | 7 |
| 10 | Enchufe e-CF | Conexión con tu módulo DGII | 9 |
| 11 | Restaurante | Mesas, comandas, cocina | 8 |
| 12 | Producción | Despliegue, respaldos, soporte | 9 |

---

## FASE 0 — Fundamentos

**Objetivo:** dejar el terreno preparado antes de escribir lógica de negocio.

**Entregables**
- Estructura del repositorio y convenciones de código.
- Proyecto Next.js + TypeScript inicializado.
- PostgreSQL corriendo en local y en la nube.
- Variables de entorno y secretos organizados.
- Verificaciones automáticas (lint, tipos, pruebas) que corren en cada cambio.
- Documento de glosario: qué llamamos "venta", "factura", "ticket", "turno".

**Decisiones que necesito de ti**
- Nombre del producto (afecta dominio, repo, marca).
- ¿Tienes ya dominio o hosting contratado?

**Criterio de terminada:** el proyecto arranca en tu máquina y en la nube,
muestra una página vacía y las verificaciones pasan en verde.

---

## FASE 1 — Núcleo multi-empresa

**Objetivo:** que existan negocios, sucursales, usuarios y permisos, con los
datos de cada negocio herméticamente separados.

**Entregables**
- Tablas: `tenant` (negocio), `sucursal`, `almacen`, `usuario`, `rol`, `permiso`.
- Row-Level Security activa y probada.
- Login, cierre de sesión, recuperación de contraseña.
- Roles predefinidos: **Dueño, Administrador, Cajero, Almacenista**.
- Selector de sucursal activa.
- Bitácora de auditoría: quién hizo qué y cuándo.

**Decisiones que necesito de ti**
- ¿Qué puede hacer y qué NO puede hacer un cajero? (¿anular ventas? ¿dar
  descuentos? ¿ver el costo de los productos? ¿abrir la gaveta sin vender?)
- ¿Se permite un mismo usuario en varias sucursales?

**Criterio de terminada:** puedo crear dos negocios distintos y demostrar que
uno no ve absolutamente nada del otro, ni por error ni a propósito.

---

## FASE 2 — Catálogo maestro

**Objetivo:** que un negocio pueda cargar todo lo que vende y a quién se lo vende.

**Entregables**
- **Productos**: código interno, código de barras, nombre, descripción,
  categoría, unidad de medida, costo, precio, impuesto aplicable, activo/inactivo.
- **Servicios** (productos que no manejan stock).
- Categorías y marcas.
- Unidades de medida, incluyendo **venta por peso/granel** (libra, kilo, unidad).
- **Impuestos**: ITBIS 18%, ITBIS 16% (reducido), exento, propina legal 10%.
  Configurable — nunca quemado en el código.
- **Listas de precio** (precio normal, mayorista, especial).
- **Clientes**: nombre, RNC/cédula, teléfono, dirección, correo, límite de
  crédito, lista de precio asignada.
- **Proveedores**: datos fiscales y de contacto.
- Importación masiva desde Excel/CSV (crítico: nadie carga 3,000 productos a mano).

**Decisiones que necesito de ti**
- ¿Un producto puede tener más de un código de barras? (común en colmados)
- ¿Manejamos precios con ITBIS incluido o desglosado? (en RD lo normal en
  colmado es **incluido**, en B2B es **desglosado**) — mi recomendación:
  soportar ambos y que cada negocio elija.
- ¿Los clientes se registran obligatoriamente o se puede vender a "Consumidor Final"?

**Nota fiscal:** aunque no emitimos e-CF, el modelo ya guarda **RNC/cédula del
cliente e ITBIS desglosado por línea**. Sin esto, tu módulo DGII no puede
funcionar después.

**Criterio de terminada:** puedo cargar un catálogo real de un colmado desde
Excel y buscar cualquier producto en menos de un segundo.

---

## FASE 3 — Inventario

**Objetivo:** que el stock que muestra el sistema sea el stock que hay en el estante.

**Entregables**
- **Almacenes** por sucursal.
- **Existencias** por producto y almacén.
- **Kardex**: histórico completo de todo movimiento de cada producto.
- **Compras a proveedor**: orden, recepción, actualización de costo.
- **Ajustes de inventario** con motivo obligatorio (merma, vencido, robo, error).
- **Transferencias entre sucursales** con confirmación de recepción.
- **Conteo físico / inventario cíclico**.
- Alertas de **stock mínimo**.
- Costeo: **promedio ponderado** (recomendado para RD por simplicidad contable).

**Decisiones que necesito de ti**
- ¿Se permite vender con stock en cero (venta en negativo)? Recomendación:
  configurable por negocio, apagado por defecto, porque destruye la confiabilidad
  del inventario.
- ¿Método de costeo: promedio ponderado o último costo?

**Criterio de terminada:** hago una compra, una venta, un ajuste y una
transferencia, y el kardex cuadra al centavo con las existencias.

---

## FASE 4 — POS online (primer sistema vendible)

**Objetivo:** que un cajero real pueda trabajar un día completo. **Este es el
primer hito con valor comercial.**

**Entregables**
- Pantalla de venta optimizada para **teclado y lector de código de barras**
  (sin obligar a usar el mouse).
- Búsqueda instantánea por código, código de barras o nombre.
- Carrito: cantidades, descuento por línea, descuento global, eliminar línea.
- **Formas de pago**: efectivo, tarjeta, transferencia, mixto. Cálculo de devuelta.
- **Turno de caja**: apertura con fondo, movimientos, cierre con arqueo y
  diferencia calculada.
- **Ventas en espera** (poner una venta en pausa y atender a otro cliente).
- **Anulación y devolución** con permiso y motivo.
- **Fiao / crédito**: venta a crédito y registro de abonos.
- Descuento automático de inventario al cerrar la venta.
- Recibo en PDF y envío por WhatsApp/correo.

**Decisiones que necesito de ti**
- ¿El cajero puede anular una venta ya cobrada, o solo el administrador?
- ¿Se permite venta a crédito ("fiao") desde el POS? ¿Con límite por cliente?
- ¿Redondeo? (en RD las monedas pequeñas escasean — ¿redondeamos a RD$1 o RD$5?)

**Criterio de terminada:** un cajero que nunca vio el sistema cierra 20 ventas
seguidas sin preguntarme nada, y el arqueo de caja cuadra.

---

## FASE 5 — Hardware y periféricos

**Objetivo:** que el POS hable con los aparatos del mostrador.

**Entregables**
- **Agente local** instalable en Windows que expone la impresora, la gaveta y la
  balanza al navegador.
- Diseño de **ticket 58mm y 80mm** con logo del negocio.
- **Apertura de gaveta** al cobrar en efectivo.
- **Lector de código de barras** (funciona como teclado — configuración de foco
  y sonidos de confirmación).
- **Balanza**: soporte de códigos de barras con peso embebido y/o lectura directa.
- Modo "sin hardware": si no hay impresora, imprime PDF o manda por WhatsApp.

**Decisiones que necesito de ti**
- ¿Qué marca/modelo de impresora térmica usan tus clientes? (Epson, Bixolon,
  genéricas chinas — cambia el protocolo)
- ¿Windows es el sistema operativo garantizado en las cajas?

**Criterio de terminada:** cobro una venta y sale el ticket impreso, la gaveta
se abre y el lector agrega productos al carrito.

---

## FASE 6 — Offline-first

**Objetivo:** que se caiga el internet y el negocio **siga vendiendo**. Este es
tu mayor diferenciador frente a la competencia.

**Entregables**
- POS instalable como **PWA** (ícono en el escritorio, pantalla completa).
- Catálogo, precios y clientes **cacheados localmente** (IndexedDB).
- Ventas guardadas en cola local cuando no hay conexión.
- **Sincronización automática** al recuperar señal, con reintentos.
- **Resolución de conflictos** (dos cajas vendieron el mismo último artículo).
- Numeración de ventas a prueba de duplicados (IDs generados en el cliente).
- Indicador visual claro de estado: en línea / sin conexión / sincronizando /
  N ventas pendientes.

**Decisiones que necesito de ti**
- ¿Cuánto tiempo máximo debe aguantar sin conexión? (1 día / 3 días / indefinido)
- Si dos cajas venden el mismo último producto sin conexión, ¿qué preferimos:
  bloquear la venta o permitirla y dejar stock negativo con alerta?

**Criterio de terminada:** desconecto el internet, hago 30 ventas, lo reconecto,
y las 30 aparecen íntegras en el servidor sin duplicados ni pérdidas.

---

## FASE 7 — Reportes y cierre

**Objetivo:** que el dueño del negocio sepa si está ganando o perdiendo dinero.

**Entregables**
- **Cierre de caja / corte X y Z** por turno y cajero.
- Ventas por día, semana, mes, sucursal, cajero, forma de pago.
- **Productos más y menos vendidos**.
- **Utilidad bruta** (venta − costo) por producto y por período.
- Inventario valorizado.
- Cuentas por cobrar (fiao pendiente por cliente, antigüedad de saldos).
- Compras por proveedor.
- Exportación a Excel y PDF de todo.
- **Panel principal** con los números del día en la primera pantalla.

**Decisiones que necesito de ti**
- ¿Qué 3 números quiere ver el dueño al abrir el sistema en la mañana?

**Criterio de terminada:** el dueño responde "¿cuánto gané ayer?" en menos de
5 segundos y 2 clics.

---

## FASE 8 — Módulos verticales

**Objetivo:** que el sistema deje de ser genérico y se sienta hecho para cada rubro.

### 8A — Farmacia
- **Lotes** y **fechas de vencimiento** por producto.
- Salida por **FEFO** (vence primero, sale primero).
- Alertas de vencimiento a 90 / 60 / 30 días.
- Presentaciones (caja, blíster, unidad) con conversión.
- Reporte de productos vencidos o próximos a vencer.

### 8B — Retail general (ropa, ferretería, repuestos)
- **Variantes** (talla, color, medida) con stock independiente.
- Matriz de variantes para carga rápida.
- Búsqueda por descripción y por equivalencias de repuestos.

### 8C — Colmado / minimarket
- **Venta por peso y a granel**.
- **Combos y paquetes**.
- Gestión de **fiao** afinada (libreta digital por cliente).
- Venta rápida por teclas de acceso directo para los 20 productos más vendidos.

**Decisiones que necesito de ti**
- Orden de prioridad entre 8A, 8B y 8C. ¿Cuál rubro tienes más cerca de vender?

**Criterio de terminada:** un dueño de cada rubro dice "esto sí está hecho para
mi negocio".

---

## FASE 9 — Capa SaaS

**Objetivo:** convertirlo de "sistema" a "negocio que cobra todos los meses".

**Entregables**
- Registro autónomo de nuevos negocios (self-service onboarding).
- **Planes y límites** (por sucursales, usuarios, productos o facturas al mes).
- Período de prueba gratuito.
- Cobro recurrente (Azul / CardNet / Stripe según lo que uses en RD).
- Panel de super-administrador: ver todos los negocios, uso, morosidad.
- Suspensión automática por falta de pago (con período de gracia).
- Respaldo y exportación de datos por negocio.

**Decisiones que necesito de ti**
- Precio y estructura de planes. ¿Cobras por sucursal, por usuario o plano?
- ¿Qué pasarela de pago vas a usar en RD?
- ¿Ofreces prueba gratis? ¿De cuántos días?

**Criterio de terminada:** un negocio se registra solo, prueba el sistema, paga
y empieza a facturar sin que tú intervengas.

---

## FASE 10 — Enchufe para facturación electrónica (tu módulo DGII)

**Objetivo:** conectar tu proyecto separado de e-CF sin reescribir este sistema.

**Ya preparado desde fases anteriores** (por eso esta fase es corta):
- RNC/cédula del cliente en el modelo desde Fase 2.
- ITBIS desglosado por línea desde Fase 2.
- Tipo de comprobante previsto por venta desde Fase 4.
- Tabla `documentos_pendientes_facturar` como bandeja de salida.
- Nombres de tablas y campos estables y documentados.

**Entregables de esta fase**
- Definición del contrato de integración con tu módulo (API, lectura de base de
  datos o webhooks — se decide cuando tu módulo esté listo).
- Campos de retorno: NCF asignado, TrackID, estado del comprobante, código QR.
- Visualización del estado fiscal de cada venta en la interfaz.
- Manejo de rechazos: qué hace el cajero si la DGII rechaza un comprobante.
- Modo contingencia coordinado con tu módulo.

**Decisiones que necesito de ti**
- El contrato de integración exacto de tu módulo, cuando lo tengas.

**Criterio de terminada:** una venta hecha en el POS termina con un e-CF
aceptado por la DGII, sin haber modificado la lógica del POS.

---

## FASE 11 — Restaurante / bar

**Objetivo:** cubrir el cuarto rubro. Se hace aparte porque es casi otro producto.

**Entregables**
- Mapa de **mesas** y salones.
- **Cuenta abierta** por mesa, con adiciones a lo largo del tiempo.
- **Comandas a cocina y bar** (impresoras separadas por área).
- **Modificadores** ("sin cebolla", "término medio", extras con precio).
- **División de cuenta** entre comensales.
- **Propina legal 10%** configurable + propina voluntaria.
- **Recetas / escandallo**: vender un plato descuenta sus insumos del inventario.
- Roles de mesero y control de mesas por mesero.

**Decisiones que necesito de ti**
- ¿Es prioridad real o puede esperar? Estimo que suma un 40% al esfuerzo total.

**Criterio de terminada:** un restaurante opera un servicio completo de cena.

---

## FASE 12 — Producción y operación

**Objetivo:** que el sistema aguante clientes reales sin que tú vivas apagando fuegos.

**Entregables**
- Despliegue en producción con dominio propio y HTTPS.
- **Respaldos automáticos diarios** con restauración probada (un respaldo que
  nunca se ha restaurado no es un respaldo).
- Monitoreo y alertas de errores.
- Manual de usuario y videos cortos por módulo.
- Canal de soporte y proceso de atención.
- Plan de actualizaciones sin tumbar a los clientes.

**Criterio de terminada:** el sistema lleva 30 días con clientes reales sin
incidentes graves.

---

## 5. Riesgos identificados

| Riesgo | Impacto | Cómo lo mitigamos |
|---|---|---|
| Fuga de datos entre negocios | **Mortal** | RLS forzada + pruebas automáticas de aislamiento en cada cambio |
| Sincronización offline con duplicados o pérdidas | Alto | IDs generados en cliente, idempotencia, pruebas de caos |
| Inventario que no cuadra | Alto | Kardex inmutable, todo movimiento con origen y motivo |
| Los 4 rubros dispersan el esfuerzo | Alto | Núcleo común + verticales; restaurante al final |
| Hardware inconsistente entre clientes | Medio | Agente local + siempre un plan B sin hardware |
| Tu módulo e-CF cambia de contrato | Medio | Capa de abstracción; el POS nunca habla directo con la DGII |
| Dependencia de una sola persona | Medio | Documentación viva y código convencional, sin trucos raros |

---

## 6. Cómo trabajamos

1. Estamos en **Fase de Planeación**. Este documento es el entregable.
2. Al terminar cada fase, presento lo hecho contra su **criterio de terminada**.
3. **Pregunto explícitamente si pasamos a la siguiente fase.** Nunca avanzo solo.
4. Si en medio de una fase aparece una decisión que cambia el rumbo, paro y pregunto.
5. Cada fase que se cierra queda documentada en `docs/` y commiteada.

---

## 7. Lo que necesito de ti para cerrar la planeación

Preguntas abiertas, en orden de importancia:

1. **Nombre del producto.**
2. **Orden de prioridad de rubros** — ¿cuál cliente tienes más cerca de cerrar?
3. **¿Restaurante entra o lo dejamos fuera del alcance inicial?**
4. **Permisos del cajero** — qué puede y qué no puede hacer.
5. **Precio con ITBIS incluido o desglosado** como comportamiento por defecto.
6. **Modelo de cobro del SaaS** — por sucursal, por usuario o plano.
7. **Marca de impresora térmica** que usan tus clientes.
