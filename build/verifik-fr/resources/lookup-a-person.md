# Rechercher une personne par nom

> Trouver des fiches personne par nom et date de naissance optionnelle (métadonnées Mongo, pas une recherche faciale 1:N)
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

Recherche les personnes déjà enregistrées pour votre client par nom (obligatoire) et date de naissance optionnelle. Utilisez cet endpoint lorsque la création renvoie 412 person_already_set, ou avant l’enrôlement, pour obtenir le _id de la personne et les code de collection sans lancer une recherche faciale 1:N.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom partiel ou complet (minimum 3 caractères après suppression des chiffres). Contains, insensible à la casse. Example: `Maria Perez`. |
| `dateofbirth` | `string` | No | — | YYYY-MM-DD. Si présent, restreint à ce jour. |
| `page` | `number` | No | — | Numéro de page (défaut : 1). |
| `limit` | `number` | No | — | Taille de page (défaut : 20, max : 100). |

### Example Query

```json
{
  "name": "Maria Perez",
  "date_of_birth": "1994-02-07",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Remarques

- Préférez ce helper (ou l’objet `data` de `412 person_already_set`) à une recherche 1:N lorsque vous connaissez une partie du nom et, éventuellement, la date de naissance. Les deux incluent `thumbnails` pour afficher le visage enrôlé à côté d’une nouvelle capture.
- Un prénom seul suffit (`name=Maria`). Ajoutez `date_of_birth` si beaucoup de personnes partagent ce prénom.
- L’unicité de `POST /v2/face-recognition/persons` est aussi **nom + date de naissance** dans une collection, pas la similarité faciale.
- `collections[].code` est la valeur que la recherche faciale attend comme `collection_id`.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Query params: `name`, `dateofbirth`, `page`, `limit`
