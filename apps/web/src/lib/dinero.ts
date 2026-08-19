import { CENTAVOS_POR_PESO } from "@/config/fiscal";
import { MARCA } from "@/config/marca";

/**
 * Manejo de dinero.
 *
 * REGLA: los importes se guardan y se operan SIEMPRE en centavos, como
 * enteros. Los numeros decimales de punto flotante pierden centavos al sumar
 * y eso hace que un arqueo de caja no cuadre.
 */

/** Convierte pesos a centavos. Redondea al centavo mas cercano. */
export function aCentavos(pesos: number): number {
  return Math.round(pesos * CENTAVOS_POR_PESO);
}

/** Convierte centavos a pesos. Solo para mostrar, nunca para calcular. */
export function aPesos(centavos: number): number {
  return centavos / CENTAVOS_POR_PESO;
}

/** Formatea un importe en centavos como texto en pesos dominicanos. */
export function formatearDinero(centavos: number): string {
  return new Intl.NumberFormat(MARCA.idioma, {
    style: "currency",
    currency: MARCA.monedaPrincipal,
    minimumFractionDigits: 2,
  }).format(aPesos(centavos));
}

/**
 * Calcula el ITBIS de un importe base.
 * Los precios se manejan desglosados: el importe base NO incluye impuesto.
 */
export function calcularItbis(baseEnCentavos: number, tasa: number): number {
  return Math.round(baseEnCentavos * tasa);
}
