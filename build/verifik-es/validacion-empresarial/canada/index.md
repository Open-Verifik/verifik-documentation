# Verificación Empresarial Canadiense

> Servicio de validación empresarial canadiense
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/canada/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/company`

Consulta registros empresariales provinciales en Canadá con business (nombre de la empresa) y province (código de provincia de dos letras). Suele devolver número de empresa, estado, identificadores de registro y domicilio cuando hay coincidencia. Apto para KYB, debida diligencia y cumplimiento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | Nombre de la empresa. Example: `BAI HENG PACKAGING SUPPLIES INC`. |
| `province` | `string` | Yes | — | Código de provincia canadiense. Example: `ON`. |

### Example Query

```json
{
  "business": "BAI HENG PACKAGING SUPPLIES INC",
  "province": "ON"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "BAI HENG PACKAGING SUPPLIES INC",
    "businessNumber": "783439201",
    "businessType": "ONTARIO BUSINESS CORP.",
    "compayName": "BAI HENG PACKAGING SUPPLIES INC.",
    "province": "ON",
    "regOfficeCity": "Richmond Hill",
    "regOfficeProvince": "Ontario",
    "registryId": "2859292",
    "status": "Active",
    "statusDate": "2021-08-10"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:19 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1J9CJ"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notas

- Contacta al soporte para campos completos del dataset.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ca/company
```

- Query params: `business`, `province`
