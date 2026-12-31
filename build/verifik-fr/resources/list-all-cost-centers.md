# Lister les centres de coût

> Listez les centres de coût du compte, avec des filtres pour l'état, le pays et la page.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

Renvoie les centres de coût de votre compte, triés par pays puis par nom.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `boolean` | No | — | true ne renvoie que les actifs. false ne renvoie que les inactifs. Omettez-le pour les deux. |
| `country` | `string` | No | — | Code pays ISO-2, par exemple ES. |
| `page` | `number` | No | — | Numéro de page, à partir de 1. |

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
      "name": "Opérations Espagne",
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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Paramètres de requête : `active`, `country`, `page`
