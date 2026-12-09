# コストセンターを作成する

> 表示名、一意のコード、ISO-2 の国でコストセンターを作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-cost-center/

### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

アカウントにコストセンターを作成します。管理ではクレジットを消費しません。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 型: string 表示名。120 文字まで。 Example: `スペイン運用`. |
| `code` | `string` | Yes | — | 型: string x-cost-center に送る値。文字、数字、.、-、_。60 文字まで。アカウントごとに一意。 Example: `SPAIN-OPS`. |
| `country` | `string` | Yes | — | 型: string ISO-2 の国コード。例: ES。 |

### Example Request Body

```json
{
  "name": "スペイン運用",
  "code": "SPAIN-OPS",
  "country": "ES"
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
POST https://api.verifik.co/v2/cost-centers
```

- Body params: `name`, `code`, `country`
