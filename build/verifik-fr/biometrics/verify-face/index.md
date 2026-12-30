# Vérifier un visage (1:1 avec une personne enregistrée)

> Comparez des images de visage à une personne enregistrée précise, à l'aide de son ID
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/verify-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

Vérifiez qu'une ou plusieurs images de visage correspondent à une personne enregistrée précise, à l'aide de son _id MongoDB. Renvoie le profil enregistré et le score de similarité lorsque min_score est atteint.

- 1:1 avec l'ID d'une personne enregistrée
- Collection facultative

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` MongoDB de la personne enregistrée à comparer. Example: `68defec6a9a7b4933d5652f3`. |
| `images` | `string[]` | Yes | — | Images du visage de la personne en base64 brut. |
| `min_score` | `number` | Yes | — | Seuil de correspondance (`0.5`–`1.0`). Example: `0.75`. |
| `search_mode` | `string` | Yes | — | Mode du moteur (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Collection facultative à utiliser lorsque la personne appartient à plusieurs collections. |

### Example Request Body

```json
{
  "id": "68defec6a9a7b4933d5652f3",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "min_score": 0.75,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Profil de la personne enregistrée vérifiée et score de similarité.

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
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

- Contrairement à la [recherche faciale (1:N)](/verifik-fr/biometrics/search), utilisez cet endpoint lorsque vous connaissez déjà l'`id` de la personne enregistrée à comparer.
- Pour comparer deux ensembles d'images quelconques sans `id` enregistré, utilisez la [comparaison faciale](/verifik-fr/biometrics/compare).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `id`, `images`, `min_score` (`0.5`–`1.0`), `search_mode`. Facultatif : `collection_id`.
