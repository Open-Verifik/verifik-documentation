# Colombia — Antecedentes judiciales (expedientes)

> Consulta expedientes judiciales en Colombia por CC, ciudad y número de documento (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-es/legal/antecedentes-judiciales-colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

Envía documentType, documentNumber y city en la query.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser CC. |
| `documentNumber` | `string` | Yes | — | Número de documento según la consulta. Example: `1234567890`. |
| `city` | `string` | Yes | — | Código de ciudad/circuito, p. ej. BOGOTA, MEDELLIN, CALI, BARRANQUILLA, u otros admitidos por la integración. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "city": "BOGOTA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "appeal": "S",
    "city": "BOGOTA",
    "codeRoom": "001",
    "consOffice": "01",
    "corporation": "EJEMPLO",
    "court": "JUZGADO EJEMPLO",
    "courtOfepms": "EPMS EXAMPLE",
    "documentNumber": "1234567890",
    "documentType": "CC",
    "filingNumber": "2024-000123",
    "municipality": "BOGOTÁ D.C.",
    "name": "USUARIO EJEMPLO",
    "receiptDate": "2024-01-15",
    "representative": "",
    "year": "2024"
  },
  "signature": {
    "dateTime": "20 de abril de 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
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
  "message": "Validation error (e.g. missing query parameter or documentType not CC)."
}
```

Este endpoint devuelve **datos de expediente judicial** desde el sistema judicial colombiano para titulares de **CC** (**cédula de ciudadanía**) en una **ciudad** (circuito) determinada. Suele incluir despacho (**EPMS**), fechas, municipio, radicación y nombres de partes cuando la fuente los provee.

## Características

- **Metadatos de expediente** según la integración con la Rama Judicial (los campos pueden variar)
- Consulta **por ciudad** con códigos de circuito admitidos
- Respuestas **firmadas**; las repeticiones pueden ir a **caché**

## Casos de uso

- **KYC y riesgo** con contexto de expediente judicial en Colombia
- **Cumplimiento y estudios legales** ligados a CC y jurisdicción (ciudad)

### Notas

- En la API, **`documentType`** solo admite **`CC`**.
- **`city`** debe coincidir con un valor aceptado por el servicio (véase **Parámetros**).
- La disponibilidad de datos depende del **registro judicial**; incluso con datos válidos puede no haber resultado.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Query params: `documentType`, `documentNumber`, `city`
