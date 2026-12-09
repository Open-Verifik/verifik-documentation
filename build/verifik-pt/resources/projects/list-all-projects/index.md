# List Projects

> Retrieve all projects for the authenticated user
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/list-all-projects/

### Endpoint

**GET** `https://api.verifik.co/v3/projects`

Retrieve a paginated list of all projects associated with the authenticated user.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | Page number (default: 1) |
| `limit` | `integer` | No | `10` | Number of items per page (default: 10, max: 100) |
| `likename` | `string` | No | — | Search term for project name |
| `wherestatus` | `string` | No | — | Filter by project status (draft, active, paused) |
| `wheretarget` | `string` | No | — | Filter by project target (personal, business) |
| `wherecreatedAt` | `string` | No | — | Filter by creation date (ISO 8601 format) |
| `instatus` | `array` | No | — | Filter by multiple statuses (["active", "paused"]) |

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

### Notes

- **Pagination**: Use `page` and `limit` parameters to navigate through results. Default limit is 10 items per page, maximum is 100.
- **Filtering**: Combine multiple query parameters to filter results. Example: `?where_status=active&like_name=kyc`
- **Search**: The `like_name` parameter performs a case-insensitive search on project names.
- **Multiple Statuses**: Use `in_status` as an array to filter by multiple statuses: `?in_status[]=active&in_status[]=paused`
- **Response Metadata**: The response includes `total` (total count), `limit`, `page`, and `pages` for pagination control.
- **Project Flows**: Each project includes its associated `projectFlows` array with complete configuration details.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/projects
```

- Query params: `page`, `limit`, `likename`, `wherestatus`, `wheretarget`, `wherecreatedAt`, `instatus`
