# コストセンターを更新する

> コストセンターの名前、コード、国、または有効フラグを変更します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/update-a-cost-center/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

コストセンターを 1 件更新します。変えるフィールドだけを送ります。すでに記録されたリクエストは、当時のコストセンターのままです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 型: string 表示名。120 文字まで。 Example: `スペイン運用`. |
| `code` | `string` | No | — | 型: string 新しいヘッダー値。文字、数字、.、-、_。60 文字まで。アカウントごとに一意。 |
| `country` | `string` | No | — | 型: string ISO-2 の国コード。 |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Example Request Body

```json
{
  "name": "スペイン運用",
  "active": true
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
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

プレーンテキスト Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
- Body params: `name`, `code`, `country`
