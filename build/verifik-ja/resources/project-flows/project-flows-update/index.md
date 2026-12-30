# プロジェクトフローの更新

> 個人を対象とするフローのプロジェクトフロー設定を更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/project-flows/project-flows-update/

### Endpoint

**PUT** `https://api.verifik.co/v3/project-flows/{id}`

既存のプロジェクトフローの設定を更新します。このエンドポイントは部分的な更新に対応しており、主に個人を対象とするフロー向けです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新するプロジェクトフローの一意の識別子 |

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

### 注意事項

- **部分的な更新**: 任意のフィールドの組み合わせを更新できます。指定したフィールドだけが更新され、その他は変更されません。
- **更新可能なフィールド**: `status`、`target`、`type`、`version`、`signUpForm`、`documents`（`documents.documentLiveness` を含む）、`liveness`（`kycType` を含む）、`humanAuthn`、`storage`（`provider`: `"ipfs" | "cloud" | "none"`）、`onboardingSettings`、`steps`、`integrations`。
- **書類の設定**: `steps.document` が "skip" でない場合、`verificationMethods` は必須です。`attemptLimit` は 1 から 5 の範囲で指定します。
- **ライブネスの設定**: `minScore` は 0.52 から 0.9、`searchMinScore` は 0.7 から 0.95、`attemptLimit` は 1 から 5 の範囲で指定します。
- **連携の設定**: `source` が "API" の場合、`apiUrl`、`apiTestType`、`apiTestValue` は必須です。
- **有効なフロー**: 変更はプロセスの途中にいるユーザーに影響する可能性があるため、有効なプロジェクトフローの更新は慎重に行ってください。
- **検証**: 整合性と正常な動作を確保するため、すべての更新はプロジェクトフローの設定全体に照らして検証されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v3/project-flows/{id}
```

- パスパラメータ: `id`
