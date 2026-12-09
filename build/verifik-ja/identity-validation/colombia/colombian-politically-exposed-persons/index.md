# 🇨🇴 コロンビア — PEP 検索（AML）

> CC / NIT で政治的露出者（PEP）を照会します（AML）。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity-validation/colombia/colombian-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/co/politically-exposed-persons`

AML向けの政治的露出者（PEP）照会です。移民のPEP（特別滞在許可）とは別です — コロンビア PEP（特別滞在） を参照。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC（個人）または NIT（法人）。 |
| `documentNumber` | `string` | Yes | — | 空白・句読点なしの番号。 Example: `123456789`. |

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
    "documentType": "CC",
    "documentNumber": "123456789",
    "detail": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "PEP001"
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
  "message": "documentType must be one of: [CC, NIT]"
}
```

### 備考(Notes)

- **PEP（AML）** と移民 **PEP** は別サービスです。
- **`documentType`** は **`CC`** / **`NIT`** のみです。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

- Query params: `documentType`, `documentNumber`
