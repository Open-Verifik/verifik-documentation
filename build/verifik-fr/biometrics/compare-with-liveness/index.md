# Comparaison avec vivacité (séquentielle)

> Comparaison 1:1 et détection de vivacité avec seuils
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

Exécute d'abord la comparaison faciale 1:1 puis, si compare_min_score est atteint (ou omis), lance la détection de vivacité passive sur l'image probe. La galerie prend en charge les URL HTTPS.

- Comparaison → vivacité séquentielles
- La galerie accepte le base64 ou les URL HTTPS

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Chaîne d'image base64 de la capture en direct. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Tableau de chaînes d'images base64 ou d'URL `https` (téléchargées et converties en interne). |
| `search_mode` | `string` | Yes | — | Mode du moteur de comparaison (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | No | `0.6` | Seuil de vivacité passive. Example: `0.6`. |
| `compare_min_score` | `number` | No | — | Seuil de comparaison facultatif (`0.67`–`0.95`). Valeur par défaut du SmartEnroll hébergé : `0.85`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

Résultats combinés de la comparaison et de la vivacité.

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
      "passed": true
    }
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
  "message": "\"search_mode\" is required",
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

## Remarques

- La comparaison s'exécute d'abord ; la vivacité s'exécute sur `probe` lorsque `compare_min_score` est atteint ou omis.
- `gallery` prend en charge les URL `https`, qui sont téléchargées et converties en interne.
- Consultez les [exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements) pour les consignes de capture.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `probe`, `gallery`, `search_mode`. Facultatif : `liveness_min_score` (par défaut `0.6`), `compare_min_score` (`0.67`–`0.95`).
