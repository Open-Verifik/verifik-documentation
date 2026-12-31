# Lister les checklists

> Lister les Check Lists enregistrées sur votre compte client, les plus récentes d’abord
> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/list-all-check-lists/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists`

Renvoie les listes enregistrées du client. Chaque élément inclut name, countries, domains, featureCodes et status. Lorsque page est présent, la réponse inclut aussi total, limit, page et pages.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | — | Lorsque défini, l’API pagine et renvoie total, limit, page et pages. Omettez-le pour obtenir uniquement le tableau correspondant. Example: `1`. |
| `perPage` | `integer` | No | — | Taille de page. Alias de limit. Appliqué même lorsque page est omis. Example: `20`. |
| `limit` | `integer` | No | — | Taille de page. Alias de perPage. |
| `search` | `string` | No | — | Filtre de nom insensible à la casse. Example: `Colombia`. |
| `text` | `string` | No | — | Alias de search. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "search": "Colombia"
}
```

### Sample Responses

#### 200 with page

```json
{
  "data": [
    {
      "_id": "6aa224c87034a338385c28c0",
      "client": "507f1f77bcf86cd799439013",
      "name": "KYC Colombia",
      "countries": [
        "Colombia",
        "Chile"
      ],
      "domains": [
        "people"
      ],
      "featureCodes": [
        "co-cedula"
      ],
      "status": "draft",
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:33:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 without page

```json
{
  "data": [
    {
      "_id": "6aa224c87034a338385c28c0",
      "client": "507f1f77bcf86cd799439013",
      "name": "KYC Colombia",
      "countries": [
        "Colombia",
        "Chile"
      ],
      "domains": [
        "people"
      ],
      "featureCodes": [
        "co-cedula"
      ],
      "status": "draft",
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:33:00.000Z"
    }
  ]
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

Listez les Check Lists enregistrées sur le client authentifié. Les résultats sont limités à ce client et triés par `updatedAt` décroissant (plus récentes d’abord). Cet appel n’exécute pas de consultations et ne consomme pas de crédits.

Utilisez `search` (ou `text`) pour filtrer par nom. Envoyez `page` lorsque vous voulez les métadonnées de pagination. Omettez `page` pour recevoir le tableau correspondant dans `data` sans les champs `total` / `pages`.

### Remarques

- Les listes appartiennent au client du JWT. Vous ne pouvez pas lire les listes d’un autre client.
- Le tri est toujours par `updatedAt` le plus récent d’abord.
- `search` et `text` font le même filtrage de nom insensible à la casse.
- `perPage` et `limit` sont des alias. Si vous envoyez `limit` sans `page`, le tableau est quand même plafonné.
- Cet endpoint ne consomme pas de crédits et n’exécute pas les services enregistrés.
- Parcours produit : [Check List](/verifik-fr/check-list). Création : [Créer une checklist](/verifik-fr/check-list/create-a-check-list).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/check-lists
```

- Paramètres de requête : `page`, `perPage`, `limit`, `search`, `text`
