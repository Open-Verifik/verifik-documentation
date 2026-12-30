# Mettre à jour un modèle Scan Prompt

> Mettez à jour un modèle Scan Prompt existant
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-prompt/update-a-scan-prompt-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Mettez à jour un modèle Scan Prompt existant. Les clients peuvent modifier leurs propres modèles personnalisés ; les modèles système sont protégés.

- Modèles du client uniquement
- Modèles système protégés

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId unique du modèle à mettre à jour. Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nom du modèle. Example: `Updated CC Template`. |
| `description` | `string` | No | — | Description du modèle. Example: `Updated description`. |
| `prompt` | `string` | No | — | Texte du prompt (minimum `50` caractères). |
| `documentTypes` | `string[]` | No | — | Tableau des types de documents auxquels le modèle s'applique. |
| `fields` | `string[]` | No | — | Tableau des champs à extraire. |
| `format` | `string` | No | — | Format de sortie (par ex. `json`). |
| `requiresBackSide` | `boolean` | No | — | Indique si le modèle requiert une image du verso. |
| `active` | `boolean` | No | — | Indique si le modèle est actif. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Example Request Body

```json
{
  "name": "Updated CC Template",
  "description": "Description mise à jour",
  "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber"
  ],
  "format": "json",
  "requiresBackSide": false,
  "active": true
}
```

### Sample Responses

#### 200 OK

Modèle Scan Prompt mis à jour.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Updated CC Template",
    "description": "Updated description",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber"
    ],
    "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
    "format": "json",
    "requiresBackSide": false,
    "system": false,
    "client": "client_id_789",
    "active": true,
    "version": 1,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 403 Forbidden

Tentative de modification d'un modèle système.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

ID de modèle introuvable.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Fonctionnalités

- **Mise à jour des modèles** : modifiez les propriétés d'un modèle existant
- **Contrôle d'accès** : les clients ne peuvent modifier que leurs propres modèles
- **Protection des modèles système** : les clients ne peuvent pas modifier les modèles système
- **Mises à jour flexibles** : modifiez n'importe quelle propriété du modèle selon vos besoins

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis). Paramètres du corps : `name`, `description`, `prompt`, `documentTypes`, `fields`, `format`, `requiresBackSide`, `active`.
