# 運転免許（ペルー）

> GET /v2/pe/driver-license により DNI でペルーの運転免許を照会します。公式記録で利用可能な場合、区分、状態、有効期限、制限、発行情報を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/driver-validation/peru-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/driver-license`

DNI によりペルーの 運転免許 を照会します（区分、状態、有効期限、制限など）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 書類種別。値: DNI. |
| `documentNumber` | `string` | Yes | — | DNI 番号（6〜8 桁）。 Example: `10000001`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000001",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "licenseCategory": "A IIb",
        "licenseStatus": "Vigente",
        "expirationDate": "14/12/2027",
        "restrictions": "SIN RESTRICCIONES"
      }
    ],
    "procedures": [
      {
        "procedure": "Revalidación",
        "category": "A IIb",
        "status": "Vigente"
      }
    ],
    "regulatoryCourses": [
      {
        "hours": 6
      }
    ],
    "tickets": [],
    "sanctions": null
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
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

### 備考

- `documentType=DNI` のみサポートされています。
- `hasProcedureInProgress` は、`hasProcedureInProgressA` または `hasProcedureInProgressB` が進行中の免許手続きを示す場合に `true` になります。
- **サンドボックスモード**: `documentNumber` **10000001**–**10000010**; `90040401` → **404**。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

- Query params: `documentType`, `documentNumber`
