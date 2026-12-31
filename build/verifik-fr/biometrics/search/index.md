# Recherche faciale (1:N)

> Recherchez un visage dans une collection (identification 1:N)
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

Recherchez une ou plusieurs images de visage dans une collection enregistrée (1:N) et obtenez les personnes correspondantes, classées par score de similarité décroissant au-dessus de min_score.

- Déduplication et identification 1:N
- Jusqu'à 100 correspondances classées

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Tableau de 1 à 3 images de visage en base64 de la même personne. |
| `min_score` | `number` | Yes | — | Seuil de correspondance (`0.2`–`1.0`). Requis : s'il est omis, renvoie `409 MissingParameter`. Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Mode du moteur de recherche (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` de collection facultatif pour limiter la recherche. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | Nombre maximal de correspondances classées à renvoyer (jusqu'à `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

Tableau classé des personnes enregistrées correspondantes au-dessus de min_score.

```json
{
  "id": "SRCH1",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.93,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
    }
  ],
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Remarques

- Fournissez 1 à 3 images de la même personne dans `images` pour améliorer le taux de détection.
- Utilisez `collections[].code` (UUID de 36 caractères) comme `collection_id`.
- Consultez [Exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `images`, `min_score` (`0.2`–`1.0`), `search_mode` (`FAST` | `ACCURATE`). Facultatif : `collection_id`, `max_results`.
