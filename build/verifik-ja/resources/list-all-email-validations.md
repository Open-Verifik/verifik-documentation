# すべてのメール検証を一覧表示する

> すべてのメール検証の一覧を取得します。フィルタリングとページ分割も利用できます
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-email-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations`

このサービスは、すべてのメール検証の一覧を取得します。フィルタリングとページ分割も利用できます。プロジェクト、ステータス、種類などのパラメータで絞り込み、特定のメール検証を見つけられます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | ページ分割のページ番号（デフォルト: 1）。 |
| `limit` | `Number` | No | — | 1 ページあたりのレコード数（デフォルト: 10、最大: 100）。 |
| `project` | `String` | No | — | プロジェクト ID で絞り込みます。 |
| `status` | `String` | No | — | ステータスで絞り込みます: new、sent、validated、expired、failed。 |
| `type` | `String` | No | — | 種類で絞り込みます: validation、login、onboarding、oneTimeLink。 |
| `email` | `String` | No | — | メールアドレスで絞り込みます。 |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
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
      "_id": "email_validation_123456789",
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
      "email": "user@example.com",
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

**型:** String
**必須:** 必須
**値:** `application/json`

#### `Authorization`

**型:** String
**必須:** 必須
**値:** `Bearer {YOUR_ACCESS_TOKEN}`

### 特徴

- **完全な一覧**: アカウントのすべてのメール検証を取得します
- **ページ分割**: ページ番号と件数の上限を指定できます
- **高度なフィルタリング**: プロジェクト、ステータス、種類、メールアドレスで絞り込めます
- **関連データの展開**: クライアントやプロジェクトのデータなど、関連情報を含めます
- **複数の状態**: ステータス（new、sent、validated、expired、failed）で絞り込めます
- **複数の言語**: JavaScript、Python、PHP、Swift に対応
- **詳細情報**: 試行回数、上限、検証のタイムスタンプが含まれます

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/email-validations
```

- クエリパラメータ: `page`、`limit`、`project`、`status`、`type`、`email`
