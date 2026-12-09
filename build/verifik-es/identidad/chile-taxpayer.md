# Chile — Consulta de contribuyente (RUT)

> Consulta contribuyente chileno por RUT: datos nominales orientados al registro tributario para KYB, facturación y validación de proveedores.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/chile-taxpayer/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/taxpayer`

Devuelve campos de nombre e identificadores alineados con uso tributario—útil para KYB, altas de proveedores y validación de facturación donde el RUT debe coincidir con el contribuyente registrado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser RUT. |
| `documentNumber` | `string` | Yes | — | Identificador tributario (dígitos; el servicio normaliza formato). Example: `263007905`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "263007905"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RICHARD",
      "DANIEL",
      "BARBERA",
      "MARICHAL"
    ],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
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
  "message": "documentNumber maximum length exceeded.\n"
}
```

Usa este endpoint cuando necesites datos **orientados al contribuyente** para un **RUT** chileno (no el flujo de cédula del registro civil). Complementa **[Verificación de identidad en Chile](/verifik-es/identidad/chile)** (`v2/cl/cedula`), pensado para **RUN / registro civil**.

## Referencia de API

### Notas

- Prefiere **`v2/cl/cedula`** para coincidencia **RUN / registro civil**; usa **`v2/cl/taxpayer`** cuando la fuente de verdad sea el **contribuyente RUT**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/taxpayer
```

- Query params: `documentType`, `documentNumber`
