# Referencia — Facturación Electrónica DGII (República Dominicana)

> **Estado: FUERA DE ALCANCE del sistema principal.**
> El módulo de e-CF se desarrolla como proyecto separado.
> Este documento existe para: (a) no perder la investigación, y (b) asegurar que
> el sistema POS deje los campos y ganchos correctos para conectarse después.
> Ver **Fase 10** del Plan Maestro.

---

## 1. Marco legal y calendario

- **Ley 32-23** de Facturación Electrónica establece la obligatoriedad.
- Calendario escalonado por categoría de contribuyente:
  - Grandes contribuyentes nacionales: **mayo 2024**
  - Grandes locales y medianos: **15 de noviembre de 2025**
  - Micro, pequeñas y no clasificados + profesionales liberales: plazo del
    **15 de mayo de 2026**; algunas fuentes mencionan prórroga a **15 de
    noviembre de 2026**.

> ⚠️ **Verificar la fecha exacta en la Oficina Virtual de la DGII.** Las fuentes
> secundarias se contradicen.

- **Sanciones:** de 5 a 50 salarios mínimos y pérdida de validez fiscal de los
  comprobantes emitidos.

**Implicación comercial:** el mercado objetivo del sistema está legalmente
obligado a adoptar facturación electrónica. Es un argumento de venta, no un
costo.

---

## 2. Tipos de e-CF

| Código | Documento | Uso |
|---|---|---|
| 31 | Factura de Crédito Fiscal Electrónica | B2B, genera crédito de ITBIS |
| 32 | Factura de Consumo Electrónica | Consumidor final, sin crédito fiscal |
| 33 | Nota de Débito Electrónica | Ajuste al alza sobre un e-CF previo |
| 34 | Nota de Crédito Electrónica | Devoluciones, descuentos, anulaciones parciales |
| 41 | Compras Electrónico | Compras a no registrados |
| 43 | Gastos Menores Electrónico | Gastos menores |
| 44 | Regímenes Especiales Electrónico | Zonas francas y similares |
| 45 | Gubernamental Electrónico | Ventas al Estado |
| 46 | Exportaciones Electrónico | Exportaciones |
| 47 | Pagos al Exterior Electrónico | Pagos al exterior |

**Para el POS lo relevante es: 32 (mayoría), 31 (clientes con RNC), 34 (devoluciones).**

---

## 3. Flujo técnico de emisión

```
1. Generar XML según esquema oficial DGII (formato e-CF v1.0, oct 2025)
2. Firmar digitalmente el XML (certificado acreditado por INDOTEL)
3. Autenticarse:  solicitar SEMILLA -> firmar semilla -> recibir TOKEN Bearer
                  (vigencia: 1 hora)
4. Enviar al Web Service de Recepción -> recibir TrackID
5. Consultar estado por TrackID hasta resolución
6. Entregar Representación Impresa (RI) con código QR al cliente
7. Gestionar Aprobación Comercial (el receptor acepta o rechaza el e-CF)
```

**Encabezado de autenticación:** `Authorization: Bearer {token}`

### Ambientes

| Ambiente | Propósito | URL de autenticación |
|---|---|---|
| TesteCF | Pruebas / pre-certificación | `https://ecf.dgii.gov.do/testecf/autenticacion` |
| CerteCF | Certificación (obligatoria) | `https://ecf.dgii.gov.do/certecf/autenticacion` |
| eCF | Producción | `https://ecf.dgii.gov.do/ecf/autenticacion` |

---

## 4. RFCE — el detalle crítico para un POS

Las **facturas de consumo menores a RD$250,000** NO se envían individualmente
como e-CF. Se reportan mediante el **RFCE (Resumen de Factura de Consumo
Electrónica)**, a través de un web service distinto (Recepción de Resumen de
Consumo Electrónico).

Las facturas de consumo **mayores a RD$250,000** sí se envían como e-CF normal.

En ambos casos el emisor debe:
- Conservar en su base de datos todas las facturas de consumo emitidas
  (Art. 16, Norma General 01-2020).
- Entregar la **Representación Impresa** al consumidor final.

> **Un POS de colmado, farmacia o restaurante opera casi 100% bajo RFCE.**
> Este es el punto donde más implementaciones fallan.

---

## 5. Requisitos previos del contribuyente

1. Estar inscrito en el RNC con obligaciones fiscales al día.
2. Poseer **certificado digital** para procesos tributarios, acreditado por
   **INDOTEL**.
3. Cumplir los requisitos técnicos de la DGII.
4. Solicitar autorización vía **Oficina Virtual** (respuesta en 2-5 días hábiles).
5. **Aprobar el proceso de certificación** antes de emitir en producción.

La DGII ofrece certificados digitales sin costo para MIPYMES junto con su
Facturador Gratuito.

---

## 6. Reportes mensuales (fuera de e-CF, pero muy vendibles)

| Formato | Contenido |
|---|---|
| **606** | Compras de bienes y servicios, costos y gastos, ITBIS adelantado, retenciones |
| **607** | Ventas de bienes y servicios, NCF emitidos, impuestos cobrados |
| **608** | Comprobantes anulados, con motivo |
| **609** | Pagos al exterior |

**Plazo:** primeros 15 días del mes siguiente (Art. 8, Norma General 07-2018).
**Deben enviarse aunque sean en cero.**

> **Oportunidad de producto:** generar los formatos 606/607/608 automáticamente
> desde el sistema es una función de altísimo valor percibido y bajo costo de
> implementación, y **no depende del módulo e-CF**. Considerar adelantarla a la
> Fase 7 (Reportes).

---

## 7. Qué debe dejar preparado el sistema POS

Para que el módulo e-CF se conecte sin reescribir nada:

| Requisito | Fase donde se implementa |
|---|---|
| RNC / cédula del cliente | Fase 2 — Catálogo |
| ITBIS desglosado por línea de venta | Fase 2 — Catálogo |
| Tasas de impuesto configurables (18%, 16%, exento) | Fase 2 — Catálogo |
| Tipo de comprobante previsto por venta | Fase 4 — POS |
| Bandeja de salida `documentos_pendientes_facturar` | Fase 4 — POS |
| Campos de retorno: NCF, TrackID, estado, QR | Fase 10 |
| Datos fiscales del emisor por tenant | Fase 1 — Núcleo |
| Nombres de tablas/campos estables y documentados | Todas |

---

## 8. Limitación del entorno de desarrollo

El proxy de red de este entorno **bloquea `dgii.gov.do`**. Los esquemas XSD,
formatos XML y PDFs técnicos oficiales deben descargarse manualmente y
colocarse en el repositorio cuando llegue la Fase 10.

Documentos a conseguir:
- Formato Comprobante Fiscal Electrónico (e-CF) v1.0
- Formato Resumen Factura Consumo Electrónica (RFCE) v1.0
- Descripción Técnica de Facturación Electrónica
- Informe Técnico e-CF v1.0
- Proceso de Certificación para ser Emisor Electrónico

---

## 9. Fuentes

- [DGII — Comprobantes Fiscales Electrónicos e-CF](https://dgii.gov.do/cicloContribuyente/facturacion/comprobantesFiscales/Paginas/comprobantesFiscalesElectronicos.aspx)
- [DGII — Documentación sobre e-CF](https://dgii.gov.do/cicloContribuyente/facturacion/comprobantesFiscalesElectronicosE-CF/Paginas/documentacionSobreE-CF.aspx)
- [DGII — Exhorto a MIPYMES, plazo 15 de mayo de 2026](https://dgii.gov.do/noticias/Paginas/DGII-exhorta-MIPYMES-acogerse-Facturacion-Electronica-antes-15-mayo-2026.aspx)
- [DGII — Listado de contribuyentes obligados](https://dgii.gov.do/cicloContribuyente/facturacion/comprobantesFiscalesElectronicosE-CF/Paginas/Listados-contribuyentes-obligados-implementar-facturacion-electronica.aspx)
- [Tipos de comprobantes fiscales electrónicos](https://facturandord.com/tipos-de-comprobantes-fiscales-electronicos-dgii/)
- [Requisitos para factura electrónica en RD 2026 — Alegra](https://blog.alegra.com/republica-dominicana/requisitos-para-factura-electronica/)
- [Obligatoriedad de factura electrónica — Alegra](https://blog.alegra.com/republica-dominicana/obligatoriedad-de-factura-electronica/)
- [Reportes contables 606, 607 y 608 — Alegra](https://blog.alegra.com/republica-dominicana/reportes-contables-606-607-608/)
- [Formatos 606, 607 y 608 de la DGII — SJ](https://www.sj.com.do/formatos-606-607-y-608-de-la-dgii-que-son-y-como-generarlos-sin-errores/)
- [Prórroga Facturación Electrónica RD 2026 — SJ](https://www.sj.com.do/prorroga-facturacion-electronica-rd-2026-dgii/)
- [Guía completa facturación electrónica RD — FacturasRD](https://www.facturasrd.com/blog/guia-completa-facturacion-electronica-republica-dominicana)
- [DGII Comprobantes Electrónicos e-CF — Contapp Digital](https://contappdigital.com/dgii-comprobantes-electronicos)
- [Proveedores autorizados de facturación electrónica en RD](https://siemprealdia.co/republica-dominicana/impuestos/proveedores-autorizados-de-facturacion-electronica/)
- [Alanube — API de facturación electrónica DGII](https://www.alanube.co/rd/)
