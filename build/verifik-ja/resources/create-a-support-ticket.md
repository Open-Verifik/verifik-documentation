# サポートチケットを作成

> カスタマーサポート向けの新しいチケットを作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-support-ticket/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

このエンドポイントでは、カスタマーサポートと問題の追跡のための新しいサポートチケットを作成できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | — | サポートチケットのタイトルまたは件名。 Example: `API Integration Issue`. |
| `description` | `string` | Yes | — | 問題または依頼の詳しい説明。 |
| `priority` | `string` | Yes | — | 優先度: low、medium、high、urgent |
| `category` | `string` | Yes | — | Category: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | チケットを分類するためのタグの配列。 |

### Example Request Body

```json
{
  "title": "API 連携の問題",
  "description": "生体認証 API の連携で問題が発生しています。認証時に 401 エラーになります。",
  "priority": "high",
  "category": "technical",
  "tags": [
    "api",
    "authentication",
    "biometric"
  ],
  "attachments": [
    {
      "filename": "error_logs.txt",
      "url": "https://storage.verifik.co/attachments/error_logs.txt",
      "size": 1024,
      "type": "text/plain"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "support_ticket_123456789",
    "title": "API Integration Issue",
    "description": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
    "status": "open",
    "priority": "high",
    "category": "technical",
    "client": "client_123456789",
    "assignedTo": null,
    "threads": [
      {
        "author": "client_123456789",
        "message": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
        "timestamp": "2024-01-15T10:30:00Z",
        "type": "user"
      }
    ],
    "attachments": [
      {
        "filename": "error_logs.txt",
        "url": "https://storage.verifik.co/attachments/error_logs.txt",
        "size": 1024,
        "type": "text/plain"
      }
    ],
    "tags": [
      "api",
      "authentication",
      "biometric"
    ],
    "resolution": null,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z",
    "resolvedAt": null
  }
}
```

#### エラー

```json
{
  "error": "Title is required",
  "message": "TITLE_REQUIRED"
}
```

#### エラー (2)

```json
{
  "error": "Invalid priority level",
  "message": "INVALID_PRIORITY"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/support-tickets
```

- 本文パラメータ: `title`、`description`、`priority`、`category`、`tags`
