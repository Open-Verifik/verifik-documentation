# Mettre à jour un centre de coût

> Modifiez le nom, le code, le pays ou l'état actif d'un centre de coût.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/update-a-cost-center/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

Met à jour un centre de coût. Envoyez seulement les champs à changer. Les requêtes déjà enregistrées gardent le centre qu'elles avaient.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Paramètre de chemin avec l'identifiant unique. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nom affiché, jusqu'à 120 caractères. Example: `Opérations Espagne`. |
| `code` | `string` | No | — | Nouvelle valeur du header. Lettres, chiffres, ., - et _, jusqu'à 60 caractères. Unique par compte. |
| `country` | `string` | No | — | Code pays ISO-2. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Example Request Body

```json
{
  "name": "Opérations Espagne",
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
    "name": "Opérations Espagne",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- Paramètres de chemin : `id`
- Paramètres du corps : `name`, `code`, `country`
