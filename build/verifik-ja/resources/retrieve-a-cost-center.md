# コストセンターを取得する

> id でコストセンターを 1 件取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-cost-center/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

アカウントのコストセンターを 1 件返します。コード、国、有効かどうかが含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "スペイン運用",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
