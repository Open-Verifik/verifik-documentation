# フロリダ州運転免許の照会

> GET /v2/usa/florida/driver-license。フロリダ州の運転免許番号で状態・制限などを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/driver-validation/florida-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

免許証番号をクエリ documentNumber で指定して照会します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | フロリダ州の運転免許番号。 Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "designations": "None on Record",
    "documentNumber": "B123-456-78-910-0",
    "endorsements": "None on Record",
    "restrictions": "None on Record",
    "status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
  },
  "signature": {
    "dateTime": "March 12, 2024 8:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XUXSL"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

フロリダ州で発行された運転免許の **状態、制限、裏書、指定** などを照会します。クエリ **`documentNumber`** に免許証番号を指定します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`
