# 🇨🇴 コロンビア — SIGEP（文書番号）

> CC または NIT でコロンビアの公務員・契約者情報を SIGEP から照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/sigep-public-servant-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/number`

documentType と documentNumber でディレクトリを検索します。氏名のみの検索は SIGEP（氏名） を使用します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC または NIT（API 検証）。 |
| `documentNumber` | `string` | Yes | — | スペース・句読点なし。 Example: `34503110`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "34503110"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "documentType": "CC",
    "documentNumber": "34503110",
    "records": [],
    "legend": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:49 AM"
  },
  "id": "VMH0I"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,NIT]"
}
```

### 備考(Notes)

- **`documentType`** は **`CC`** / **`NIT`** のみです。
- 空の **`records`** と **`legend`** が返る場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/number
```

- Query params: `documentType`, `documentNumber`
