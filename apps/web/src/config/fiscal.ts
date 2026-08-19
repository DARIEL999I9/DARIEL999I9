/**
 * Constantes fiscales de Republica Dominicana.
 *
 * IMPORTANTE: estos son los valores POR DEFECTO del sistema. A partir de la
 * Fase 2 cada negocio define sus propias tasas en base de datos; estas
 * constantes solo alimentan la carga inicial. Nunca leer estas tasas
 * directamente desde la logica de venta.
 */

/** El sistema guarda y muestra los precios SIEMPRE desglosados. */
export const PRECIOS_CON_IMPUESTO_INCLUIDO = false;

export const TASAS_ITBIS = {
  /** Tasa general. */
  GENERAL: 0.18,
  /** Tasa reducida para bienes especificos. */
  REDUCIDA: 0.16,
  /** Bienes y servicios exentos. */
  EXENTO: 0,
} as const;

export type CodigoTasaItbis = keyof typeof TASAS_ITBIS;

/**
 * Los importes monetarios se manejan en CENTAVOS con enteros, nunca en
 * numeros decimales de punto flotante. 100 centavos = RD$1.00.
 */
export const CENTAVOS_POR_PESO = 100;
