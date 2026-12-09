# Colombia — Situación militar

> Consulta la situación militar en Colombia con cédula de ciudadanía (CC). Datos oficiales vía Verifik.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

Consulta la situación militar con documentType=CC y el número de cédula. Solo se acepta CC (Cédula de Ciudadanía).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser CC. No se aceptan CE, PPT u otros tipos. |
| `documentNumber` | `string` | Yes | — | Número de la cédula a consultar. Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "Texto de dirección o guía según la fuente",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "APELLIDO NOMBRE",
    "place": "Texto de lugar del registro",
    "remissSince": "Fecha o texto de estado si aplica",
    "state": "Texto de situación militar"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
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
  "message": "Error de validación (parámetro faltante o documentType distinto de CC)."
}
```

### Notas

- Solo **`CC`** es válido para **`documentType`**.
- La disponibilidad y el contenido de los campos dependen del registro en la fuente oficial.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Query params: `documentType`, `documentNumber`
