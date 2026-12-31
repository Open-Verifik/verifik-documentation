# すべての生体認証検証を一覧表示する

> 指定したフィルターとパラメータに基づいて生体認証検証レコードの一覧を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

認証済みクライアントが所有する生体認証検証レコードの一覧を、ページ分割とフィルター付きで取得します。

- 無料の読み取り呼び出し（0 クレジット）
- ページネーションと絞り込みに対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | ページ番号（`1` から開始）。 |
| `perPage` | `number` | No | `20` | 1 ページあたりの件数。 Example: `10`. |
| `offset` | `number` | No | — | レコードをスキップするための、`page` の代わりとなるパラメータ。 |
| `populates[]` | `string[]` | No | — | 展開する関連エンティティ。 Values: `client`, `project`, `projectFlow`. |
| `where_status` | `string` | No | — | 検証ステータスで絞り込みます。 Values: `new`, `sent`, `validated`, `failed`, `expired`. Example: `validated`. |
| `where_type` | `string` | No | — | 検証の種類で絞り込みます。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. Example: `login`. |
| `where_livenessSession` | `string` | No | — | ライブネスセッションの ObjectId で絞り込みます。 |
| `in_status` | `string[]` | No | — | 複数のステータスで絞り込みます（例: `in_status[]=validated&in_status[]=failed`）。 |
| `where>_createdAt` | `string` | No | — | 指定した ISO 日付より後に作成されたレコードに絞り込みます（例: `2026-12-01`）。 |
| `sort` | `string` | No | `-createdAt` | 並び順（降順にするには先頭に `-` を付けます）。 Example: `-createdAt`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK

ページ分割された生体認証検証の一覧。

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "status": "validated",
      "identifier": "user@example.com",
      "type": "login",
      "livenessScore": 0.95,
      "riskScore": 0.05,
      "createdAt": "2026-12-09T10:30:00Z",
      "updatedAt": "2026-12-09T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 401 Unauthorized

Bearer トークンがないか無効です。

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/biometric-validations
```

- ヘッダー: `Accept: application/json`、`Authorization: Bearer <token>`
- クエリパラメータ: `page`、`perPage`、`offset`、`populates[]`、`where_status`、`where_type`、`where_livenessSession`、`in_status`、`where>_createdAt`、`sort`。
