# Désactiver un centre de coût

> Désactivez un centre de coût pour qu'il ne soit plus assigné aux nouvelles requêtes. L'historique d'usage est conservé.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-cost-center/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

Désactive un centre de coût. L'enregistrement n'est pas supprimé : active passe à false et l'historique d'usage reste attaché. Les nouvelles requêtes ne peuvent plus utiliser ce centre.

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
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- Paramètres de chemin : `id`
