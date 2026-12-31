# Liste des modèles Scan Prompt

> Récupérez la liste des modèles Scan Prompt disponibles
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-prompt/list-of-scan-prompt-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

Récupérez la liste des modèles Scan Prompt disponibles. Chaque client voit ses propres modèles personnalisés ainsi que les modèles système de Verifik.

- Lecture gratuite (0 crédit)
- Modèles système et client

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Filtre facultatif par type de document (par ex. `CC`, `DNI`). |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

Liste des modèles système et client correspondants.

```json
{
  "data": [
    {
      "_id": "template_id_123",
      "name": "CC - Escaneo de cédulas de Colombia",
      "description": "Template for scanning Colombian ID cards",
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
      "requiresBackSide": true,
      "system": true,
      "active": true,
      "version": 1
    },
    {
      "_id": "template_id_456",
      "name": "Custom CC Template",
      "description": "Custom template for CC documents",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber"
      ],
      "prompt": "Extract these fields from the document: {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": false,
      "system": false,
      "client": "client_id_789",
      "active": true,
      "version": 1
    }
  ]
}
```

#### 401 Unauthorized

Jeton Bearer absent ou invalide.

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## Fonctionnalités

- **Gestion des modèles** : récupérez tous les modèles disponibles
- **Filtrage** : filtrez les modèles par type de document
- **Contrôle d'accès** : les super-administrateurs voient tous les modèles ; les clients voient les leurs et ceux du système
- **Modèles système** : accès aux modèles système préconfigurés
- **Modèles client** : accès aux modèles personnalisés créés par le client

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- En-têtes : `Accept: application/json`, `Authorization: Bearer <token>`
- Paramètres de requête facultatifs : `documentType`.
