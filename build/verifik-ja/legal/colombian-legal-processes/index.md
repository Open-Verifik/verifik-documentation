# 🇨🇴 コロンビア — 司法手続き

> CC または NIT でコロンビアの裁判手続き一覧を照会します（Rama Judicial）。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

クエリに documentType（CC / NIT）と documentNumber を送ります。司法の検索は名寄せに依存するため、結果が空になる場合があります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC または NIT。 |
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
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [
      {
        "despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
        "departamento": "BOGOTÁ",
        "fechaProceso": "2007-09-21T00:00:00",
        "llaveProceso": "110014003XXXXXXXXX"
      }
    ],
    "pagination": {
      "page": "1",
      "pages": "2",
      "records": "21"
    }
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "検証エラー（CC・NIT 以外の documentType など）。"
}
```

### 備考(Notes)

- **`documentType`** は **`CC`** / **`NIT`** のみです。
- 空の **`list`** が返ることがあります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

- Query params: `documentType`, `documentNumber`
