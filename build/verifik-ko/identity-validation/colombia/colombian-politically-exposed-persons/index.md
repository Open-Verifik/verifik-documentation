# 🇨🇴 콜롬비아 — PEP 조회(AML)

> CC·NIT로 정치적 노출 인물(PEP) 여부를 조회합니다 (AML).
> Canonical docs: https://docs.verifik.co/verifik-ko/identity-validation/colombia/colombian-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/co/politically-exposed-persons`

AML/규제용 정치적 노출 인물(PEP) 조회입니다. 이민 PEP(특별 체류 허가)와 다릅니다 — 콜롬비아 PEP(특별 체류) 참고.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC(개인) 또는 NIT(법인). |
| `documentNumber` | `string` | Yes | — | 공백·구두점 없는 번호. Example: `123456789`. |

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

### 참고(Notes)

- **PEP(AML)** 과 이민 **PEP** 명칭이 겹칠 수 있습니다.
- **`documentType`** 은 **`CC`** 또는 **`NIT`** 만 허용됩니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

- Query params: `documentType`, `documentNumber`
