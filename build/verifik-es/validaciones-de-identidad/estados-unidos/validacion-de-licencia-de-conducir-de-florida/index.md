# Validación de Licencia de Conducir de Florida

> Valida licencias de conducir de Florida con la API KYC de Verifik
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-de-identidad/estados-unidos/validacion-de-licencia-de-conducir-de-florida/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

Consulta el estado, vigencia, restricciones, endosos y designaciones de una licencia de conducir de Florida mediante documentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de licencia de conducir de Florida. Example: `D12345678901234`. |

### Example Query

```json
{
  "documentNumber": "D12345678901234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "designations": "None on Record",
    "documentNumber": "D12345678901234",
    "endorsements": "None on Record",
    "restrictions": "None on Record",
    "status": "As of February 26, 2024, at 12:11 AM, Florida driver license number D12345678901234 is Valid. This license is a Class E with an expiration date of 12/28/2026."
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

La API de Verificación de Licencias de Conducir de Verifik te ayuda a autenticar licencias de conducir emitidas en el estado de Florida, Estados Unidos.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`
