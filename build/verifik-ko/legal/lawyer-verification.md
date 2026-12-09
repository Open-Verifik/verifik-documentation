# 🇨🇴 콜롬비아 — 변호사 조회

> CC·CE·NIT로 콜롬비아 변호사 공개 등록 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/lawyer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/abogados`

쿼리로 documentType(CC, CE, NIT)과 documentNumber 를 보냅니다. 응답의 results 배열에 레지스트리 항목이 담깁니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, NIT 중 하나. |
| `documentNumber` | `string` | Yes | — | 조회할 신분증·NIT 번호. Example: `123456789`. |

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
  "message": "유효성 오류(CC·CE·NIT 외 documentType 등)."
}
```

### 참고(Notes)

- **`documentType`** 은 **`CC`**, **`CE`**, **`NIT`** 만 허용됩니다.
- 등록 결과가 없으면 **404** 가 날 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/abogados
```

- Query params: `documentType`, `documentNumber`
