/**
 * Identidad del producto.
 *
 * NOMBRE PROVISIONAL. Cambiar el nombre comercial del sistema se hace
 * unicamente aqui: ningun otro archivo debe escribir el nombre a mano.
 */
export const MARCA = {
  nombre: "Cuadre",
  descripcionCorta: "Punto de venta e inventario para negocios dominicanos",
  /** Se usa en titulos de pagina, tickets y correos. */
  nombreLegal: "Cuadre",
  paisPrincipal: "RD",
  monedaPrincipal: "DOP",
  simboloMoneda: "RD$",
  /** Zona horaria de Republica Dominicana (sin horario de verano). */
  zonaHoraria: "America/Santo_Domingo",
  /** Idioma por defecto de la interfaz. */
  idioma: "es-DO",
} as const;

export type Marca = typeof MARCA;
