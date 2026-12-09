# RNMC de la Policía premium

> Consulta RNMC solo para CC. Envías el número de documento y Verifik resuelve la fecha de expedición. Cuesta 1.20 créditos.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

Consulta RNMC solo para CC. Envías el número de documento y Verifik resuelve la fecha de expedición. Cuesta 1.20 créditos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser CC. |
| `documentNumber` | `string` | Yes | — | Número de cédula, sin espacios ni puntos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

El mismo resultado de medidas correctivas que [Cumplimiento policial](/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial). Envías el número de la cédula de ciudadanía. Verifik resuelve la fecha de expedición. No envías `date`.

## Qué consulta usar

| | RNMC estándar | RNMC premium |
| --- | --- | --- |
| Endpoint | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| Créditos | **0.30** | **1.20** |
| Tipos de documento | `CC`, `CE`, `PPT`, `PA` | Solo `CC` |
| Fecha de expedición | Tú envías `date` (`DD/MM/YYYY`) | No es un parámetro. Verifik la resuelve |
| Resultado | Medidas correctivas pendientes | Los mismos campos |

Usa la consulta estándar cuando ya tienes la fecha de expedición, o cuando el documento es `CE`, `PPT` o `PA`. Usa premium cuando solo tienes el número de `CC` y quieres que Verifik resuelva la fecha. Premium cuesta más porque esa resolución va incluida.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- Query params: `documentType`, `documentNumber`
