# Recherche faciale 1:N (en direct)

> Recherche 1:N avec vivacité sur l'image probe
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

Effectue une vérification de vivacité passive du visage sur une seule capture et, si liveness_min_score est atteint, exécute une recherche de similarité 1:N dans votre collection enregistrée.

- Détection de vivacité + recherche 1:N
- PAD iBeta niveau 2

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Chaîne d'une seule image de visage en base64. Example: `<base64>`. |
| `os` | `string` | Yes | — | Origine de la capture (`ANDROID`, `IOS` ou `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `liveness_min_score` | `number` | Yes | — | Seuil de vivacité passive (`0.5`–`1.0`). Example: `0.6`. |
| `min_score` | `number` | Yes | — | Seuil de correspondance faciale (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Mode du moteur de recherche (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` de collection facultatif pour limiter la recherche. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Score de vivacité et personnes correspondantes classées.

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## Exigences relatives à l'image

Des règles de capture plus strictes s'appliquent à la détection de vivacité (cadre du visage `>= 224x224`, marge `>= 25px`, distance interpupillaire `>= 80px`, tangage/lacet `<= ±30°`). Consultez [Exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `image`, `os`, `liveness_min_score`, `min_score`, `search_mode`. Facultatif : `collection_id`.
