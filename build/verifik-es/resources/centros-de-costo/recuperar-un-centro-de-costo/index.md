# Consultar un centro de costo

> Consulta un centro de costo por su id.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/recuperar-un-centro-de-costo/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Devuelve un centro de costo de tu cuenta, con su código, su país y si está activo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Operación España",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
