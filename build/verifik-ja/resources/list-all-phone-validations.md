# すべての電話番号認証を一覧取得

> 任意のフィルタリングとページネーションで、すべての電話番号認証の一覧を取得する
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-phone-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

このサービスは、任意のフィルタリングとページネーションで、すべての電話番号認証の一覧を取得します。プロジェクト、ステータス、種類などのパラメータでフィルタし、特定の電話番号認証を見つけられます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | ページネーション用のページ番号（デフォルト: 1）。 |
| `limit` | `Number` | No | — | ページあたりのレコード数（デフォルト: 10、最大: 100）。 |
| `project` | `String` | No | — | プロジェクト ID でフィルタします。 |
| `status` | `String` | No | — | ステータスでフィルタ: new、sent、validated、failed。 |
| `type` | `String` | No | — | 種類でフィルタ: validation、login、onboarding。 |
| `countryCode` | `String` | No | — | 国コードでフィルタします。 Example: `+1`. |
| `phone` | `String` | No | — | 電話番号でフィルタします。 |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "phone_validation_123456789",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "project": {
        "_id": "project_123456789",
        "name": "Example Project",
        "description": "Example project description"
      },
      "status": "validated",
      "countryCode": "+1",
      "phone": "1234567890",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

## Features

- **完全な一覧**: アカウント内のすべての電話番号認証を取得
- **ページネーション**: page と limit によるページネーションに対応
- **高度なフィルタリング**: プロジェクト、ステータス、種類、国コード、電話番号でフィルタ
- **データのポピュレート**: クライアントやプロジェクトなどの関連情報を含める
- **複数の状態**: ステータス（new、sent、validated、failed）でフィルタ
- **国コード**: 国際国コードによる具体的なフィルタリング
- **複数言語**: JavaScript、Python、PHP、Swift に対応
- **詳細情報**: 試行回数、上限、検証タイムスタンプを含む

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Query params: `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
