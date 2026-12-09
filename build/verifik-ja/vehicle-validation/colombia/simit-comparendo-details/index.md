# 🇨🇴 SIMIT - 違反切符詳細

> GET /v2/co/simit/comparendo で単一 comparendo の詳細を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/simit-comparendo-details/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

書類・comparendo 番号・交通機関 ID を指定すると、単一の SIMIT comparendo 詳細を返します。一覧は SIMIT - 違反切符（GET /v2/co/simit/comparendos）を使用してください。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PA、PPT、NIT、RC、TI。 |
| `documentNumber` | `string` | Yes | — | スペースなしの書類番号。 Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | SIMIT comparendo 番号。 Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | 交通機関 ID。 Example: `25612100`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001",
  "numeroComparendo": "2561200100010000000001",
  "idOrganismoTransito": "25612100"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": {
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

### 備考

- **一覧**：[SIMIT - 違反切符](/vehicle-validation/colombia/simit-fines)。
- Sandbox：CC `10000001`–`10000010`；`90040401` → 404。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Query params: `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
