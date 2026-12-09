# 🇨🇴 コロンビア — 司法記録（裁判所事件）

> CC・都市・番号でコロンビアの裁判所事件（expediente）を照会します（Rama Judicial）。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-judicial-records/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

クエリに documentType（CC のみ）、documentNumber、city（例: BOGOTA）を指定します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC のみ。 |
| `documentNumber` | `string` | Yes | — | 照会番号。 Example: `1234567890`. |
| `city` | `string` | Yes | — | 司法区の都市コード（例: BOGOTA, MEDELLIN）。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "city": "BOGOTA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567890",
    "city": "BOGOTA",
    "courtOfepms": "EPMS EXAMPLE",
    "filingNumber": "2024-000123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 3:55 PM"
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

### 備考(Notes)

- **`documentType`** は **`CC`** のみです。
- **`city`** は連携で許可されたコードを使ってください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Query params: `documentType`, `documentNumber`, `city`
