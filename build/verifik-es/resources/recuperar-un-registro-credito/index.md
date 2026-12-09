# Recuperar un Registro de Crédito

> Recupera un registro de crédito específico utilizando su identificador único
> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-un-registro-credito/

### Endpoint

**GET** `https://api.verifik.co/v2/credits/{id}`

Recupera un registro de crédito específico por su identificador único. Este endpoint devuelve información detallada sobre una sola transacción de crédito incluyendo su estado, monto e información del cliente asociado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | No | — | Requerido: Sí El identificador único del registro de crédito que deseas recuperar. |

### Example Path Parameters

```json
{
  "id": "credit_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "superAdmin"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "credit_123456789",
    "amount": 1000,
    "status": "approved",
    "category": "purchase",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "superAdmin": {
      "_id": "admin_123456789",
      "name": "Admin User",
      "email": "admin@verifik.co"
    },
    "description": "Compra de crédito para uso de API",
    "transactionId": "txn_123456789",
    "paymentMethod": "credit_card",
    "currency": "USD",
    "exchangeRate": 1,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 404

```json
{
  "error": "Registro de crédito no encontrado",
  "message": "CREDIT_RECORD_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "No autorizado",
  "message": "UNAUTHORIZED"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/credits/{id}
```

- Path params: `id`
