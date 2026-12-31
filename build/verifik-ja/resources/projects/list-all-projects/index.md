# プロジェクトを一覧表示する

> 認証済みユーザーのすべてのプロジェクトを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/projects/list-all-projects/

### Endpoint

**GET** `https://api.verifik.co/v3/projects`

認証済みユーザーに関連付けられたすべてのプロジェクトの一覧を、ページ分割で取得します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | ページ番号（デフォルト: 1） |
| `limit` | `integer` | No | `10` | 1 ページあたりの件数（デフォルト: 10、最大: 100） |
| `likename` | `string` | No | — | プロジェクト名の検索語 |
| `wherestatus` | `string` | No | — | プロジェクトのステータスで絞り込む（draft、active、paused） |
| `wheretarget` | `string` | No | — | プロジェクトの対象で絞り込む（personal、business） |
| `wherecreatedAt` | `string` | No | — | 作成日で絞り込む（ISO 8601 形式） |
| `instatus` | `array` | No | — | 複数のステータスで絞り込む（["active", "paused"]） |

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

### 注意事項

- **ページ分割**: `page` と `limit` パラメータを使って結果を順に取得します。デフォルトは 1 ページあたり 10 件、最大は 100 件です。
- **フィルタリング**: 複数のクエリパラメータを組み合わせて結果を絞り込めます。例: `?where_status=active&like_name=kyc`
- **検索**: `like_name` パラメータは、プロジェクト名を大文字と小文字を区別せずに検索します。
- **複数のステータス**: `in_status` を配列として使用すると、複数のステータスで絞り込めます: `?in_status[]=active&in_status[]=paused`
- **レスポンスのメタデータ**: レスポンスには、ページ分割の制御に使用する `total`（総件数）、`limit`、`page`、`pages` が含まれます。
- **プロジェクトフロー**: 各プロジェクトには、完全な設定の詳細を持つ `projectFlows` 配列が含まれます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v3/projects
```

- クエリパラメータ: `page`、`limit`、`likename`、`wherestatus`、`wheretarget`、`wherecreatedAt`、`instatus`
