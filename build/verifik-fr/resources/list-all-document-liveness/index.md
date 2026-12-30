# Lister toutes les validations de Vivacité des documents

> Récupérez une liste paginée des validations de Vivacité des documents de votre compte, avec filtrage et développement des relations facultatifs.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

Renvoie une liste paginée des validations de Vivacité des documents appartenant à votre client authentifié (ou à l'AppRegistration d'onboarding active). Les champs imageUrl sauvegardés sont automatiquement renvoyés sous forme d'URL présignées à durée limitée.

- Lecture gratuite (0 crédit)
- Pagination et filtres

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Numéro de la page à récupérer. Example: `1`. |
| `perPage` | `number` | No | `25` | Nombre d'enregistrements par page. Example: `10`. |
| `sort` | `string` | No | `-createdAt` | Ordre de tri (par exemple, `-createdAt`, `aggregatedScore`). |
| `where_isLive` | `boolean` | No | — | Filtrer par verdict global (`true` ou `false`). |
| `where_appRegistration` | `string` | No | — | Filtrer par ObjectId de l'`AppRegistration` associée. |
| `populates[]` | `string[]` | No | — | Objets associés à développer, en option (`client`, `appRegistration`). Values: `client`, `appRegistration`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

Liste paginée des validations de Vivacité des documents.

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

Authentification absente ou autorisation de lecture insuffisante.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de requête : `page`, `perPage`, `sort`, `where_isLive`, `where_appRegistration`, `populates[]`
