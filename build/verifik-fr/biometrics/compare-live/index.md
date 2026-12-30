# Comparaison faciale (en direct)

> Comparaison 1:1 avec capture en direct et seuil de vivacité
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

Comparez une seule image capturée en direct à une galerie d'images de visage de référence, en appliquant à cette capture un seuil configurable de vivacité passive.

- Comparaison 1:1 + détection de vivacité combinées
- PAD iBeta niveau 2

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Chaîne d'image base64 unique pour la capture en direct. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Tableau de chaînes d'images base64 à comparer. |
| `os` | `string` | Yes | — | Origine de la capture (`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | `string` | Yes | — | Mode du moteur de comparaison (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | Yes | — | Seuil de vivacité passive requis (`0.52`–`1.0`). Example: `0.65`. |
| `compare_min_score` | `number` | No | — | Seuil de réussite facultatif de la comparaison (`0.67`–`0.95`). Example: `0.8`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

Score de comparaison 1:1 accompagné d'une évaluation passive de la vivacité.

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 Validation Error

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
  "code": "MissingParameter"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Exigences relatives à l'image

Des règles de capture plus strictes s'appliquent à l'image en direct `probe` (cadre du visage `>= 224x224`, marge `>= 25px`, distance interpupillaire `>= 80px`, inclinaison/rotation `<= ±30°`). Consultez les [exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `probe` (string), `gallery` (`string[]`), `os`, `search_mode`, `liveness_min_score` (`0.52`–`1.0`). Facultatif : `compare_min_score` (`0.67`–`0.95`).
