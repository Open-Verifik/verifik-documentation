# Actualizar un centro de costo

> Cambia el nombre, el código, el país o el estado activo de un centro de costo.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/actualizar-un-centro-de-costo/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

Actualiza un centro de costo. Envía solo los campos que quieres cambiar. Las solicitudes ya registradas conservan el centro de costo que tenían.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Requerido: No Nombre visible, hasta 120 caracteres. Example: `Operación España`. |
| `code` | `string` | No | — | Requerido: No Nuevo valor del header. Letras, números, ., - y _, hasta 60 caracteres. Único por cuenta. |
| `country` | `string` | No | — | Requerido: No Código de país ISO-2. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Example Request Body

```json
{
  "name": "Operación España",
  "active": true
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
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
- Body params: `name`, `code`, `country`
