# Comparaison faciale

> Comparaison faciale 1:1 pour vérifier l'identité
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Comparez une image de visage à une ou plusieurs images de visage d'une galerie (par exemple un selfie et le portrait d'une pièce d'identité) et obtenez un score de similarité normalisé.

- Correspondance faciale 1:1
- Modes FAST et ACCURATE

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | Tableau contenant au moins une chaîne d'image de visage en base64 brut. |
| `gallery` | `string[]` | Yes | — | Tableau de chaînes d'images de visage en base64 brut servant de référence pour la comparaison. |
| `search_mode` | `string` | Yes | — | Mode du moteur : vitesse ou précision (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `compare_min_score` | `number` | No | `0.85` | Seuil de réussite pour le score de comparaison (`0.67`–`0.95`). Example: `0.85`. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE",
  "compare_min_score": 0.85
}
```

### Sample Responses

#### 200 OK

Score de similarité 1:1 renvoyé dans l'enveloppe certifiée Verifik.

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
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

## Seuils de correspondance faciale

| Contexte | Valeurs habituelles / autorisées |
| --- | --- |
| Valeur par défaut du SmartEnroll hébergé / flux de projet | **`0.85`** (`compareMinScore`) |
| Plage autorisée du SmartEnroll hébergé / flux de projet | **`0.65`–`0.95`** |
| API directe (`compare_min_score`) | **`0.67`–`0.95`** (par défaut `0.85` si omis) |

Les portraits imprimés des pièces d'identité obtiennent souvent un score plus faible face à un selfie en direct que les comparaisons entre deux images en direct. Consultez [Exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements).

## Remarques

- `probe` et `gallery` doivent être des chaînes base64 ; les images de moins d'environ 100 caractères renvoient `412:only_images_in_base64`.
- Le paramètre `cropFace` côté serveur n'est pas pris en charge sur les endpoints de comparaison.
- Pour lire un résultat de comparaison faciale SmartEnroll, utilisez [`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/verifik-fr/resources/app-registrations/retrieve-an-app-registration).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `probe` (`string[]`), `gallery` (`string[]`), `search_mode` (`FAST` | `ACCURATE`). Facultatif : `compare_min_score` (`0.67`–`0.95`).
