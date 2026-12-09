# コストセンターを一覧する

> アカウントのコストセンターを一覧します。有効状態、国、ページで絞り込めます。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

アカウントのコストセンターを返します。国、次に名前の順です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `string` | No | — | 型: boolean true は有効のみ、false は無効のみです。省略すると両方を返します。 |
| `country` | `string` | No | — | 型: string ISO-2 の国コード。例: ES。 |
| `page` | `string` | No | — | 型: number ページ番号。1 から。 |

### Example Query

```json
{
  "active": true,
  "country": "ES",
  "page": 1,
  "limit": 50
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "スペイン運用",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Query params: `active`, `country`, `page`
