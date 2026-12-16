# すべての Webhook を一覧取得

> 任意のフィルターおよびページネーション付きですべての Webhook 一覧を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-webhooks/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks`

アカウントで作成したすべての Webhook を取得できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | レコード数が多い場合に指定するページ番号。 Example: `1`. |
| `perPage` | `number` | No | — | 1 ページあたりに取得するレコード数。 Example: `20`. |
| `like_name` | `string` | No | — | Webhook 名に対する大文字小文字を区別しない部分一致フィルター。 |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "like_name": "KYC"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "66de320d6a5c6ef0e02d4223",
      "client": "613375a1eab2fe08527f81e2",
      "projectFlow": [],
      "isActive": true,
      "name": "KYC Onboarding Events",
      "url": "https://your-app.example.com/webhooks/verifik",
      "notification": {
        "success": false,
        "fail": true,
        "_id": "66de320d6a5c6ef0e02d4222"
      },
      "updatedAt": "2026-10-30T23:23:57.678Z",
      "createdAt": "2026-10-30T23:23:57.678Z",
      "__v": 0
    }
  ]
}
```

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/webhooks
```

- クエリパラメータ: `page`, `perPage`, `like_name`
