# API de antecedentes policiales en Colombia (Policía Nacional)

> API para consultar antecedentes policiales en Colombia (Policía Nacional) — asuntos pendientes con las autoridades judiciales vía GET o POST /v2/co/policia/consultar.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecedentes/verificacion-antecedentes-colombia-policia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/consultar`

El servicio de Verificación de Antecedentes Policiales de Colombia permite verificar si una persona tiene asuntos pendientes con las autoridades judiciales colombianas, de conformidad con el Artículo 248 de la Constitución. Envíe documentType y documentNumber por GET (query) o POST (cuerpo JSON). Un data exitoso incluye documentType, d…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores válidos: CC, CE, PPT, PA, DP. DP es Documento Diplomático. PPT se acepta; el portal de la Policía lo trata como un pasaporte. |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar, sin espacios ni puntos. Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "details": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES de conformidad con lo establecido en el artículo 248 de la Constitución Política de Colombia."
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7QS69"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo de Documento Inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE,PPT,PA,DP]"
}
```

#### 409 (Origen no disponible)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

Consulta el producto en [API KYC Colombia](https://verifik.co/api-kyc-colombia/).

## Referencia de API

### Notas

- Se admiten **GET** y **POST**. POST envía los mismos campos en el cuerpo JSON.
- El portal de la Policía imprime **apellidos y luego nombres**. Verifik devuelve primero los nombres de pila: `firstName` `LILIA MANUELA`, `lastName` `LESPORT FERNANDEZ`, `fullName` `LILIA MANUELA LESPORT FERNANDEZ` y `arrayName` con nombres y luego apellidos.
- En producción, `data.details` es solo la oración **NO TIENE** / **REGISTRA ASUNTOS**. La leyenda constitucional se elimina.
- Cuando el portal de la Policía no puede generar el certificado en línea, la API igual responde **200**. `data.details` es la frase oficial de atención presencial (“El resultado de su consulta no puede ser generado…”). Esa página no es un **404**. Los campos de nombre se incluyen solo si Verifik ya los tiene en caché.
- El sandbox puede incluir también `legend`. No trate `legend` como un campo garantizado en producción.
- Los `documentType` permitidos son **CC**, **CE**, **PPT**, **PA** y **DP** (Documento Diplomático). **PPT** se acepta; el portal lo trata como un pasaporte.
- Esta ruta no exige `date` de expedición (RNMC sí).
- Fallos temporales del origen o del captcha devuelven **409** con `Endpoint_out_of_service` o `captcha_failed`.
- Para medidas correctivas pendientes, use [Colombia - Cumplimiento Policial](/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial) (`GET /v2/co/policia/rnmc`).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/consultar
```

- Query params: `documentType`, `documentNumber`
