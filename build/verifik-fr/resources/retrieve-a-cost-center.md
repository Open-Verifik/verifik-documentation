# Consulter un centre de coût

> Consultez un centre de coût à partir de son id.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-cost-center/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Renvoie un centre de coût de votre compte, avec son code, son pays et s'il est actif.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Paramètre de chemin avec l'identifiant unique. |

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
    "name": "Opérations Espagne",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers/{id}
```

- Paramètres de chemin : `id`
