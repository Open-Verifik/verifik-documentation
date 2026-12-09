# 🇨🇴 콜롬비아 — 사법 기록(재판부 사건)

> CC·도시·문서번호로 콜롬비아 재판부 사건(expediente)을 조회합니다 (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-judicial-records/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

쿼리로 documentType(CC만), documentNumber, city(예: BOGOTA)를 보냅니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC 만 허용. |
| `documentNumber` | `string` | Yes | — | 조회할 번호. Example: `1234567890`. |
| `city` | `string` | Yes | — | 사법부 회로 코드(예: BOGOTA, MEDELLIN). |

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

### 참고(Notes)

- API는 **`documentType`** = **`CC`** 만 허용합니다.
- **`city`** 는 연동에서 지원하는 코드여야 합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Query params: `documentType`, `documentNumber`, `city`
