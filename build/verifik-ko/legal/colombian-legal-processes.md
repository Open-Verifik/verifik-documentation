# 🇨🇴 콜롬비아 — 사법 절차

> CC 또는 NIT로 콜롬비아 법원 사건 목록을 조회합니다 (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

쿼리로 documentType(CC 또는 NIT)과 documentNumber 를 보냅니다. 사법부 조회는 이름 매칭에 의존하므로 결과가 없거나 불완전할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC 또는 NIT. |
| `documentNumber` | `string` | Yes | — | 조회할 번호. Example: `123456789`. |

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
  "message": "유효성 오류(CC·NIT 외 documentType 등)."
}
```

### 참고(Notes)

- **`documentType`** 은 **`CC`** 또는 **`NIT`** 만 허용됩니다.
- 이름 기반 조회 한계로 **빈 목록**이 나올 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

- Query params: `documentType`, `documentNumber`
