# Détection de visage

> Détectez des visages avec POST /v2/face-recognition/face-validation. image est obligatoire. Les valeurs par défaut sont min_score 0.5 et search_mode FAST.
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/face-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/face-validation`

Lisez d'abord face_count. Chaque élément de faces a score et bbox. imageDimensions est la largeur et la hauteur décodées. engine nomme le détecteur.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Image du visage en base64 ou data URI. Obligatoire. Example: `data:image/jpeg;base64,AAAA`. |
| `minscore` | `number` | No | `.` | Facultatif. Cette route le met à 0.5 par défaut. |
| `searchmode` | `string` | No | `.` | Facultatif. Cette route le met à FAST par défaut. L'autre valeur est ACCURATE. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,AAAA"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "face_count": 1,
    "faces": [
      {
        "score": 0.97,
        "bbox": [
          80,
          60,
          280,
          320
        ]
      }
    ],
    "imageDimensions": {
      "width": 640,
      "height": 480
    },
    "engine": "insightface"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**Détection de visage** est `POST /v2/face-recognition/face-validation`, un alias du moteur de détection. `image` est obligatoire. Si vous les omettez, cette route met `min_score` à `0.5` et `search_mode` à `FAST`. La charge réelle est `face_count`, `faces` (chacun avec `score` et `bbox`), `imageDimensions` et `engine`.

## Ce que l'appel renvoie

- `face_count`
- `faces[].score` et `faces[].bbox`
- `imageDimensions` et `engine`

## Cas d'usage

- Comptez les visages avant la preuve de vie.
- Lisez la boîte du visage principal.
- Utilisez le score et le mode par défaut si vous n'avez que l'image.

---

## Référence de l'API

### Remarques

- `image` est le seul champ obligatoire.
- Un `min_score` omis devient `0.5` et un `search_mode` omis devient `FAST`.
- La réponse utilise `bbox`, pas un objet de repères séparé.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `image` uniquement | 200 avec face_count, faces, imageDimensions et engine. |
| Valeur obligatoire absente | Omettez `image` | 409 MissingParameter. |
| Valeur inconnue | `min_score: 0.8`, `search_mode: "ACCURATE"` | 200 avec le score et le mode envoyés. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/face-validation
```

- Body params: `image`, `minscore`, `searchmode`
