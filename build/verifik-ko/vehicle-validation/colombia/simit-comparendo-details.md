# 🇨🇴 SIMIT - 범칙금 상세

> GET /v2/co/simit/comparendo로 단일 comparendo 상세를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/simit-comparendo-details/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

문서, comparendo 번호, 교통 기관 ID를 제공하면 단일 SIMIT comparendo 상세를 반환합니다. 목록은 SIMIT - 벌금 (GET /v2/co/simit/comparendos)을 사용하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, PA, PPT, NIT, RC, TI. |
| `documentNumber` | `string` | Yes | — | 공백 없는 문서 번호. Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | SIMIT comparendo 번호. Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | 교통 기관 ID. Example: `25612100`. |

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

### 참고

- **목록** comparendos: [SIMIT - 벌금](/vehicle-validation/colombia/simit-fines).
- Sandbox: CC `10000001`–`10000010`; `90040401` → 404.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Query params: `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
