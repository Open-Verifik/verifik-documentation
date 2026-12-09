# Verificación Empresarial Boliviana

> Servicio de validación empresarial boliviano
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/company`

Recuperar datos de empresa boliviana por identificador tributario.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Company identifier. Example: `1234567`. |
| `documentType` | `string` | Yes | — | Allowed: NIT. Values: `NIT`. |

### Example Query

```json
{
  "documentNumber": "1234567",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "INETYF AUTOMATIZACION",
    "dateLastState": "",
    "documentNumber": "5287278014",
    "documentType": "NIT",
    "status": "ACTIVO"
  },
  "signature": {
    "dateTime": "October 10, 2025 10:47 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "80NJ4"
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
GET https://api.verifik.co/v2/bo/company
```

- Query params: `documentNumber`, `documentType`
