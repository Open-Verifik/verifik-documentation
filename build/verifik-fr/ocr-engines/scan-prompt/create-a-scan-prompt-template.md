# Créer un modèle Scan Prompt

> Créez un modèle d'extraction OCR Scan Prompt personnalisé avec vos champs, types de documents et instructions de prompt via POST /v2/ocr/scan-prompt/template.
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-prompt/create-a-scan-prompt-template/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

Crée un modèle d'extraction Scan Prompt réutilisable au niveau de votre compte client, définissant les types de documents cibles, les champs structurés à extraire, le format de sortie et les instructions de prompt.

- Modèle scopé client
- Réutilisable avec Scan Prompt et Scan Agent

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom d'affichage du modèle OCR. Example: `Custom CC Template`. |
| `code` | `string` | Yes | — | Code machine unique du modèle. Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | Texte d'instruction du prompt (minimum 50 caractères). Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | Tableau non vide (1 à 100) des types de documents pris en charge (ex. ["CC"]). |
| `fields` | `string[]` | Yes | — | Tableau non vide (1 à 100) des clés de champs structurés à extraire. |
| `format` | `string` | Yes | — | Format de sortie souhaité (par exemple json). |
| `description` | `string` | No | — | Description lisible facultative du modèle. Example: `Custom template for Colombian ID cards`. |
| `project` | `string` | No | — | ObjectId hexadécimal sur 24 caractères du projet facultatif. |
| `version` | `number` | No | `1` | Version facultative du modèle (0.1 à 9999). |

### Example Request Body

```json
{
  "name": "Custom CC Template",
  "code": "custom_cc_v1",
  "description": "Modèle personnalisé pour les cartes d'identité colombiennes",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

Modèle Scan Prompt nouvellement créé.

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Custom CC Template",
    "code": "custom_cc_v1",
    "description": "Custom template for Colombian ID cards",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber",
      "dateOfBirth"
    ],
    "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
    "format": "json",
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

Prompt de moins de 50 caractères ou champ requis manquant.

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Champs requis : `name`, `code`, `prompt` (min 50 car.), `documentTypes` (1–100 éléments), `fields` (1–100 éléments), `format`.
- Champs facultatifs : `description`, `project`, `version`.
