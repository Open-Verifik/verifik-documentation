# Lister les projets

> Récupérer tous les projets de l'utilisateur authentifié
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/list-all-projects/

### Endpoint

**GET** `https://api.verifik.co/v3/projects`

Récupérez une liste paginée de tous les projets associés à l'utilisateur authentifié.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | Numéro de page (par défaut : 1) |
| `limit` | `integer` | No | `10` | Nombre d'éléments par page (par défaut : 10, max : 100) |
| `likename` | `string` | No | — | Terme de recherche pour le nom du projet |
| `wherestatus` | `string` | No | — | Filtrer par statut de projet (draft, active, paused) |
| `wheretarget` | `string` | No | — | Filtrer par cible du projet (personal, business) |
| `wherecreatedAt` | `string` | No | — | Filtrer par date de création (format ISO 8601) |
| `instatus` | `array` | No | — | Filtrer par plusieurs statuts (["active", "paused"]) |

### Example Query

```json
{
  "page": 1,
  "limit": 10
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "My KYC Project",
      "identifier": "my-kyc-project",
      "contactEmail": "admin@example.com",
      "privacyUrl": "https://example.com/privacy",
      "termsAndConditionsUrl": "https://example.com/terms",
      "status": "active",
      "currentStep": 6,
      "lastStep": 6,
      "demoMode": false,
      "allowedCountries": [
        "United States",
        "Canada"
      ],
      "dataProtection": {
        "name": "John Doe",
        "email": "dpo@example.com",
        "address": "123 Main St",
        "address2": "Suite 100",
        "city": "New York",
        "country": "United States",
        "postalCode": "10001"
      },
      "branding": {
        "backgroundColor": "#01236D",
        "buttonColor": "#B2BDD3",
        "buttonTextColor": "#FFFFFF",
        "textColor": "#8091B6",
        "titleColor": "#000000",
        "logo": "https://example.com/logo.png",
        "image": "https://example.com/hero-image.png",
        "imageBackgroundColor": "white",
        "backgroundImage": null,
        "backgroundImageColor": ""
      },
      "projectFlows": [
        {
          "_id": "64a1b2c3d4e5f6789012346",
          "type": "onboarding",
          "target": "personal",
          "status": "active",
          "version": 3,
          "redirectUrl": "https://example.com/success",
          "webhookUrl": "https://example.com/webhook",
          "signUpForm": {
            "fullName": true,
            "fullNameStyle": "separate",
            "email": true,
            "emailGateway": "mailgun",
            "phone": true,
            "phoneGateway": "whatsapp",
            "countryCode": "US",
            "showTermsAndConditions": true,
            "showPrivacyNotice": true,
            "allowAdditionalFields": false,
            "additionalFields": []
          },
          "documents": {
            "attemptLimit": 3,
            "criminalHistoryVerification": true,
            "informationVerification": true,
            "screening": true,
            "verificationMethods": [
              "SCAN_PROMPT"
            ],
            "documentTypes": [
              {
                "country": "United States",
                "configurations": [
                  {
                    "active": true,
                    "documentCategory": "government_id",
                    "documentTemplates": []
                  }
                ]
              }
            ]
          },
          "liveness": {
            "attemptLimit": 3,
            "minScore": 0.65,
            "searchMinScore": 0.8,
            "searchMode": "FAST"
          },
          "steps": {
            "document": "mandatory",
            "liveness": "mandatory"
          },
          "integrations": {
            "redirectUrl": "https://example.com/success",
            "webhook": "64a1b2c3d4e5f6789012347",
            "source": "NONE",
            "strategy": "none",
            "apiUrl": "",
            "apiTestType": "email",
            "apiTestValue": ""
          }
        }
      ],
      "version": 2,
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T15:30:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### Remarques

- **Pagination** : utilisez les paramètres `page` et `limit` pour parcourir les résultats. La limite par défaut est de 10 éléments par page, avec un maximum de 100.
- **Filtrage** : combinez plusieurs paramètres de requête pour filtrer les résultats. Exemple : `?where_status=active&like_name=kyc`
- **Recherche** : le paramètre `like_name` effectue une recherche sur le nom des projets sans tenir compte de la casse.
- **Plusieurs statuts** : utilisez `in_status` sous forme de tableau pour filtrer par plusieurs statuts : `?in_status[]=active&in_status[]=paused`
- **Métadonnées de la réponse** : la réponse comprend `total` (nombre total), `limit`, `page` et `pages` pour gérer la pagination.
- **Flux de projet** : chaque projet comprend son tableau `projectFlows` associé, avec tous les détails de configuration.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/projects
```

- Paramètres de requête : `page`, `limit`, `likename`, `wherestatus`, `wheretarget`, `wherecreatedAt`, `instatus`
