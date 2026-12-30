# Atualizar fluxo de projeto

> Atualize a configuração de fluxos de projeto com target pessoal
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/project-flows/project-flows-update/

### Endpoint

**PUT** `https://api.verifik.co/v3/project-flows/{id}`

Atualize a configuração de um fluxo de projeto existente. Este endpoint aceita atualizações parciais e é voltado a fluxos com target pessoal.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O identificador único do fluxo de projeto a ser atualizado |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "documents": {
    "attemptLimit": 5,
    "criminalHistoryVerification": true,
    "verificationMethods": [
      "SCAN_AGENT"
    ],
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    },
    "documentTypes": [
      {
        "country": "United States",
        "configurations": [
          {
            "active": true,
            "documentCategory": "government_id"
          }
        ]
      }
    ]
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": [
      "documentType",
      "country"
    ],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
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
      "showTermsAndConditions": true,
      "showPrivacyNotice": true,
      "additionalFields": [],
      "allowAdditionalFields": false
    },
    "documents": {
      "attemptLimit": 5,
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
      "minScore": 0.7,
      "searchMinScore": 0.85,
      "searchMode": "ACCURATE"
    },
    "steps": {
      "document": "mandatory",
      "liveness": "mandatory"
    },
    "integrations": {
      "redirectUrl": "https://example.com/success",
      "webhook": "64a1b2c3d4e5f6789012347",
      "source": "API",
      "strategy": "blacklist",
      "apiUrl": "https://api.example.com/check",
      "apiTestType": "email",
      "apiTestValue": "test@example.com"
    },
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### Notas

- **Atualizações parciais**: você pode atualizar qualquer combinação de campos. Somente os campos especificados serão atualizados; os demais permanecem inalterados.
- **Campos atualizáveis**: `status`, `target`, `type`, `version`, `signUpForm`, `documents` (incluindo `documents.documentLiveness`), `liveness` (incluindo `kycType`), `humanAuthn`, `storage` (`provider`: `"ipfs" | "cloud" | "none"`), `onboardingSettings`, `steps`, `integrations`.
- **Configuração de documentos**: `verificationMethods` é obrigatório quando `steps.document` não é "skip". `attemptLimit` deve estar entre 1 e 5.
- **Configuração da prova de vida**: `minScore` deve estar entre 0.52 e 0.9; `searchMinScore` entre 0.7 e 0.95; `attemptLimit` entre 1 e 5.
- **Configuração da integração**: `apiUrl`, `apiTestType` e `apiTestValue` são obrigatórios quando `source` é "API".
- **Fluxos ativos**: tenha cuidado ao atualizar fluxos de projeto ativos, pois as alterações podem afetar usuários que estão passando pelo processo.
- **Validação**: todas as atualizações são validadas em relação à configuração completa do fluxo de projeto para garantir consistência e funcionamento correto.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v3/project-flows/{id}
```

- Parâmetros de caminho: `id`
