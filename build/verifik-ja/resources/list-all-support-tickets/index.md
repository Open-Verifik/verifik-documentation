# すべてのサポートチケットを一覧表示

> 任意のフィルターとページネーションを使って、すべてのサポートチケットを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-support-tickets/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

任意のフィルターとページネーションを使って、サポートチケットの一覧を取得します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | ページネーションのページ番号。 Example: `1`. |
| `limit` | `number` | No | — | 1 ページあたりの件数。 Example: `10`. |
| `status` | `string` | No | — | チケットのステータスで絞り込み。 Example: `open`. |
| `category` | `string` | No | — | チケットのカテゴリで絞り込み。 Example: `technical`. |
| `priority` | `string` | No | — | チケットの優先度で絞り込み。 Example: `high`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "open",
  "category": "technical",
  "priority": "high",
  "countByStatus": true
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": [
    {
      "_id": "support_ticket_123456789",
      "title": "API Integration Issue",
      "description": "Having trouble integrating the biometric validation API...",
      "status": "open",
      "priority": "high",
      "category": "technical",
      "client": "client_123456789",
      "assignedTo": null,
      "tags": [
        "api",
        "authentication",
        "biometric"
      ],
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "counts": {
    "open": 5,
    "pending": 3,
    "in_progress": 2,
    "resolved": 10,
    "closed": 8
  }
}
```

#### エラー

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/support-tickets
```

- クエリパラメータ: `page`、`limit`、`status`、`category`、`priority`
