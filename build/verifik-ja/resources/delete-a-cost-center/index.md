# コストセンターを無効にする

> コストセンターを無効にして、新しいリクエストに割り当てられないようにします。利用履歴は残ります。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-cost-center/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

コストセンターを無効にします。レコードは削除されません。active が false になり、利用履歴はそのまま残ります。新しいリクエストはこのセンターを使えません。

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
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

プレーンテキスト Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
