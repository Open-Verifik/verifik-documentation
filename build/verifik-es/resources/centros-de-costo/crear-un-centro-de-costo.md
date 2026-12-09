# Crear un centro de costo

> Crea un centro de costo con un nombre visible, un código único y un país ISO-2.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/crear-un-centro-de-costo/

### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

Crea un centro de costo en tu cuenta. Administrar centros de costo no consume créditos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Requerido: Sí Nombre visible, hasta 120 caracteres. Example: `Operación España`. |
| `code` | `string` | No | — | Requerido: Sí Valor que enviarás en x-cost-center. Letras, números, ., - y _, hasta 60 caracteres. Único por cuenta. Example: `SPAIN-OPS`. |
| `country` | `string` | No | — | Requerido: Sí Código de país ISO-2, por ejemplo ES. |

### Example Request Body

```json
{
  "name": "Operación España",
  "code": "SPAIN-OPS",
  "country": "ES"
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
POST https://api.verifik.co/v2/cost-centers
```

- Body params: `name`, `code`, `country`
