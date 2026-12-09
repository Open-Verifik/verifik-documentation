# Desactivar un centro de costo

> Desactiva un centro de costo para que no se asigne a nuevas solicitudes. El historial de uso se conserva.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/desactivar-un-centro-de-costo/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

Desactiva un centro de costo. El registro no se borra: active pasa a false y el historial de uso sigue ligado a él. Las solicitudes nuevas ya no pueden usar este centro.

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
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
