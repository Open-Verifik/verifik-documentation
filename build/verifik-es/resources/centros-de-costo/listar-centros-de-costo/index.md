# Listar centros de costo

> Lista los centros de costo de tu cuenta, con filtros opcionales de estado, país y página.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/centros-de-costo/listar-centros-de-costo/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

Devuelve los centros de costo de tu cuenta. El orden es por país y luego por nombre.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `boolean` | No | — | Requerido: No true devuelve solo los activos. false devuelve los inactivos. Si lo omites, devuelve ambos. |
| `country` | `string` | No | — | Requerido: No Código de país ISO-2, por ejemplo ES. |
| `page` | `number` | No | — | Requerido: No Número de página, desde 1. |

### Example Query

```json
{
  "active": true,
  "country": "ES",
  "page": 1,
  "limit": 50
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "Operación España",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Query params: `active`, `country`, `page`
