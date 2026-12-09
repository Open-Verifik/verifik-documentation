# Listar Todos los Registros de Crédito

> Recupera una lista de todos los registros de crédito con filtrado y paginación opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todos-los-registros-credito/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

Recupera una lista de registros de Crédito en el sistema de Verifik. Este endpoint devuelve un array de objetos de crédito, cada uno conteniendo información detallada sobre transacciones de crédito, saldos y cuentas de cliente asociadas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Requerido: No Especifica el número de página para la paginación, comenzando desde 1. |
| `perPage` | `Number` | No | — | Requerido: No Define el número de elementos por página para la paginación. Example: `20`. |
| `populates[]` | `String` | No | — | Requerido: No Rellena el campo especificado, transformando referencias por id en objetos completos. Opciones disponibles: client, superAdmin |
| `wherestatus` | `String` | No | — | Requerido: No Condición where para filtrar por estado. Opciones: approved, pending, failed, postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | Requerido: No Condición where para filtrar por categoría. Opciones: purchase, usage Values: `purchase`, `usage`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "populates[]": [
    "client"
  ],
  "where_status": "approved",
  "where_category": "purchase"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "credit_123456789",
      "amount": 1000,
      "status": "approved",
      "category": "purchase",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "description": "Compra de crédito para uso de API",
      "transactionId": "txn_123456789",
      "paymentMethod": "credit_card",
      "currency": "USD",
      "exchangeRate": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 20,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Parámetros de consulta inválidos",
  "code": "INVALID_PARAMETERS"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/credits
```

- Query params: `page`, `perPage`, `populates[]`, `wherestatus`, `wherecategory`
