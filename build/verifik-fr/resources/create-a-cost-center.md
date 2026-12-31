# Créer un centre de coût

> Créez un centre de coût avec un nom affiché, un code unique et un pays ISO-2.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-cost-center/

### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

Crée un centre de coût sur votre compte. Gérer les centres de coût ne consomme pas de crédits.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom affiché, jusqu'à 120 caractères. Example: `Opérations Espagne`. |
| `code` | `string` | Yes | — | Valeur que vous enverrez dans x-cost-center. Lettres, chiffres, ., - et _, jusqu'à 60 caractères. Unique par compte. Example: `SPAIN-OPS`. |
| `country` | `string` | Yes | — | Code pays ISO-2, par exemple ES. |

### Example Request Body

```json
{
  "name": "Opérations Espagne",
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
POST https://api.verifik.co/v2/cost-centers
```

- Paramètres du corps : `name`, `code`, `country`
