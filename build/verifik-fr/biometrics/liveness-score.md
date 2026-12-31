# Score de vivacité

> Score de vivacité pour une seule image de visage (API publique stable)
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/liveness-score/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

Renvoie un score de vivacité passive sur une seule image, avec détection des attaques de présentation (PAD), et un résultat réussite/échec, grâce à la technologie biométrique de Verifik certifiée iBeta Level 2.

- Certifié iBeta niveau 2
- PAD ISO 30107 niveaux 1 et 2
- Même facturation AppFeature que /liveness

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origine de la capture (`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Données d'image en base64 (data URI ou base64 brut) ou URL `https` (téléchargée et convertie en interne). Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | Collection facultative à associer à la tentative de détection de vivacité. |
| `liveness_min_score` | `number` | No | `0.6` | Seuil de réussite/échec (`liveness_score > min_score`). Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

Score de vivacité passive du visage et décision réussite/échec.

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| Utilisation | Détection de vivacité standard | Réponse de vivacité centrée sur le score |
| Facturation | AppFeature de détection de vivacité | Même AppFeature de vivacité (chemin réécrit pour les crédits) |
| Corps | `os`, `image`, facultatifs : `collection_id`, `liveness_min_score` | Identique |

## Exigences relatives à l'image

L'image doit contenir un seul visage entièrement visible, avec un cadre du visage d'au moins `224x224` pixels, une marge d'au moins 25 pixels, au moins 80 pixels entre les pupilles et une inclinaison ou rotation maximale de ±30°. Consultez les [exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `os`, `image`. Facultatif : `collection_id`, `liveness_min_score` (par défaut `0.6`).
