# Glosario

Vocabulario común del proyecto. Cuando el código, la interfaz y las
conversaciones usan la misma palabra para la misma cosa, se evitan errores que
después cuestan semanas.

## Estructura del negocio

| Término | Significado |
|---|---|
| **Negocio** (tenant) | Empresa cliente del SaaS. Sus datos están completamente aislados de los demás negocios. |
| **Sucursal** | Local físico de un negocio. Un negocio tiene una o varias. |
| **Almacén** | Lugar donde vive el inventario. Una sucursal puede tener varios (salón, depósito, vitrina). |
| **Caja** | Terminal donde se cobra. Una sucursal puede tener varias. |
| **Turno de caja** | Período entre la apertura y el cierre de una caja por un cajero. Es la unidad del arqueo. |

## Venta

| Término | Significado |
|---|---|
| **Venta** | El hecho comercial: alguien pagó por algo. Es el registro maestro. |
| **Ticket** | La representación impresa de una venta. Papel, no dato. |
| **Factura** | La representación formal de una venta, con datos fiscales del cliente. |
| **Línea de venta** | Cada producto dentro de una venta, con su cantidad, precio e impuesto. |
| **Venta en espera** | Venta pausada para atender a otro cliente. No afecta inventario. |
| **Anulación** | Deja sin efecto una venta completa. Devuelve el inventario. |
| **Devolución** | Regresa parte de una venta. Devuelve inventario parcialmente. |
| **Fiao** | Venta a crédito informal, típica del colmado dominicano. Genera cuenta por cobrar. |
| **Abono** | Pago parcial contra una venta a crédito. |
| **Arqueo** | Conteo del efectivo en caja al cerrar turno, contra lo que el sistema dice que debería haber. |

## Inventario

| Término | Significado |
|---|---|
| **Producto** | Algo que se vende y descuenta inventario. |
| **Servicio** | Algo que se vende y NO descuenta inventario. |
| **Existencia** | Cantidad disponible de un producto en un almacén. |
| **Movimiento** | Todo cambio de existencia: compra, venta, ajuste, transferencia. **Es inmutable.** |
| **Kardex** | Histórico completo de movimientos de un producto. La verdad del inventario. |
| **Ajuste** | Corrección manual de existencias, siempre con motivo (merma, vencido, robo, error de conteo). |
| **Transferencia** | Movimiento de inventario entre dos almacenes. |
| **Costo promedio** | Costo de un producto calculado como promedio ponderado de sus compras. |
| **Lote** | Grupo de unidades del mismo producto con la misma fecha de vencimiento (farmacia). |
| **Variante** | Versión de un producto con talla, color o medida distinta, con stock propio (retail). |

## Dinero e impuestos

| Término | Significado |
|---|---|
| **Centavos** | Unidad interna de todo importe. **Siempre entero, nunca decimal.** |
| **Precio base** | Precio sin impuesto. Es lo que se guarda. |
| **ITBIS** | Impuesto sobre Transferencias de Bienes Industrializados y Servicios. Tasa general 18%. |
| **Desglosado** | El precio y el impuesto se muestran por separado. **Es el comportamiento del sistema.** |
| **Lista de precio** | Conjunto de precios aplicable a un tipo de cliente (normal, mayorista, especial). |

## Fiscal (módulo externo)

| Término | Significado |
|---|---|
| **RNC** | Registro Nacional del Contribuyente. Identificador fiscal de empresas en RD. |
| **NCF** | Número de Comprobante Fiscal. |
| **e-CF** | Comprobante Fiscal Electrónico. Ver [referencia DGII](01-referencia-dgii-ecf.md). |
| **DGII** | Dirección General de Impuestos Internos. Autoridad tributaria dominicana. |
| **Consumidor Final** | Cliente que no requiere crédito fiscal y puede no estar identificado. |

## Palabras que NO usamos

Para evitar ambigüedad:

- ~~"Orden"~~ → di **venta** o **compra**, según el sentido.
- ~~"Item"~~ → di **producto** o **línea de venta**.
- ~~"Stock"~~ en código → di **existencia**. En conversación es aceptable.
- ~~"Cliente"~~ para referirse al negocio que usa el SaaS → ese es el **negocio**.
  **Cliente** es siempre quien le compra al negocio.
