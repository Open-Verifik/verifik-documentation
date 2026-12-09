# 🇨🇴 コロンビア — 弁護士照会

> CC・CE・NITでコロンビアの弁護士公開登録を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/lawyer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/abogados`

クエリに documentType（CC / CE / NIT）と documentNumber を送ります。結果は results 配列に入ります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、NIT のいずれか。 |
| `documentNumber` | `string` | Yes | — | 照会する番号。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "María",
    "fullName": "María González López",
    "lastName": "González López",
    "results": [
      {
        "documentNumber": "123456789",
        "documentTypeName": "Cédula de ciudadanía",
        "firstName": "María",
        "lastName": "González López",
        "statusName": "Vigente",
        "tarcarliceNumber": "987654"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "ABC12"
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
  "message": "検証エラー（CC・CE・NIT 以外の documentType など）。"
}
```

### 備考(Notes)

- **`documentType`** は **`CC`** / **`CE`** / **`NIT`** のみです。
- 該当がなければ **404** になる場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/abogados
```

- Query params: `documentType`, `documentNumber`
