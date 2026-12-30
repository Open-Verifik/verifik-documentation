# Recherche faciale 1:N (utilisateur actif)

> Variante de recherche 1:N sans vivacité, pour les sessions actives
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

Identification faciale 1:N rapide à partir d'une seule image, sans vivacité, conçue pour les sessions d'utilisateurs actifs de confiance et les authentifications répétées.

- Recherche 1:N rapide en session active
- Sans surcoût de détection de vivacité

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Chaîne de l'image du visage en base64. Example: `<base64>`. |
| `os` | `string` | Yes | — | Origine de la capture (`ANDROID`, `IOS` ou `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `min_score` | `number` | Yes | — | Seuil de correspondance (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Mode du moteur de recherche (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` de collection facultatif pour limiter la recherche. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Correspondances d'utilisateurs actifs classées, au-dessus de min_score.

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## Remarques

- Aucun contrôle de vivacité n'est effectué ; à utiliser lorsque vous faites déjà confiance au contexte de capture.
- Consultez [Exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `image`, `os`, `min_score`, `search_mode`. Facultatif : `collection_id`.
