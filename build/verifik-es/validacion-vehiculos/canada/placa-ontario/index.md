# 🇨🇦 Canadá - Vencimiento de Placa Ontario

> Consulta de vencimiento de calcomanía de placa de Ontario vía GET /v2/ca/ontario/plate con plate y permitNumber.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/canada/placa-ontario/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/plate`

Envía una solicitud GET con los parámetros plate y permitNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa de pasajero de Ontario en formato ABCD123 (4 letras + 3 dígitos, sin espacios). Example: `BKTR456`. |
| `permitNumber` | `string` | Yes | — | Número de permiso del documento de registro (8 caracteres). Example: `N9166001`. |

### Example Query

```json
{
  "plate": "BKTR456",
  "permitNumber": "N9166001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "expired": false,
    "expiryDate": "2027-01-24T04:41:22.932Z",
    "permitNumber": "N9166001",
    "plateNumber": "BKTR456",
    "success": true
  },
  "signature": {
    "dateTime": "July 7, 2026 11:31 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing plate\n"
}
```

Consulta el vencimiento de la calcomanía de placa de Ontario usando el **número de placa** y el **número de permiso del vehículo** (tarjeta verde / documento de registro emitido por Ontario).

Campos típicos de respuesta: `expired`, `plateNumber`, `permitNumber`, `expiryDate` y `success`. `expired` es `true` cuando `expiryDate` es anterior al momento actual.

Utiliza este servicio para confirmar rápidamente la vigencia de la calcomanía ante el registro gubernamental de Ontario. Ideal para onboarding de flotas, cumplimiento normativo y verificación de vehículos.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/plate
```

- Query params: `plate`, `permitNumber`
