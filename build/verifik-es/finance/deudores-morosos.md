# Colombia — Deudores morosos (BDME)

> Consulta la BDME (Base de Datos de Morosos) de Colombia mediante GET /v2/co/deudoresmorosos.
> Canonical docs: https://docs.verifik.co/verifik-es/finance/deudores-morosos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/deudoresmorosos`

Solo GET por query: documentType y documentNumber. No hay ruta POST en el backend actual.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Usa CC, CE, PA, NIT o PPT (mapeo a tipos BDME en la integración). |
| `documentNumber` | `string` | Yes | — | Número sin espacios ni signos. Example: `800096561`. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "800096561"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800096561",
    "reportingEntity": "…",
    "reportedName": "…",
    "phone": "…",
    "city": "…",
    "status": "…"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

Verifik consulta la **BDME** (*Base de Datos de Morosos*), el boletín de **deudores morosos** de la **Contaduría General de la Nación**, usando **`documentType`** y **`documentNumber`**. La integración devuelve **estado** y campos de **reporte** cuando la fuente responde con coincidencia.

## Qué devuelve la API

- Eco de **`documentType`** / **`documentNumber`**
- **`status`** y campos de entidad / ciudad / teléfono cuando existan
- Respuesta **firmada** por Verifik

## Características

- Personas naturales y **NIT** vía `documentType`
- Solo **GET** con parámetros de consulta
- Flujo con **captcha** en origen; fallos pueden aparecer como **5xx**

## Casos de uso

- **Crédito** y riesgo
- **Proveedores** y **KYB**

### Notas

- **`documentType`** y **`documentNumber`** son **obligatorios** (409 si falta alguno).
- La BDME es un boletín oficial; interpreta resultados según normativa y política interna.
- **PPT** usa el mapeo de la integración; valida en tu entorno si es crítico.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/deudoresmorosos
```

- Query params: `documentType`, `documentNumber`
