# 🇨🇴 콜롬비아 — 국민ID 검증(확장)

> CC 번호·발급일로 공식 출처 기준 확장 국민ID 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

documentType=CC, documentNumber, 발급일 date(DD/MM/YYYY). 동일 필드로 POST JSON 도 지원합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC 만. |
| `documentNumber` | `string` | Yes | — | 공백·구두점 없는 번호. Example: `123456789`. |
| `date` | `string` | Yes | — | 문서 발급일 DD/MM/YYYY. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 11:42 AM"
  }
}
```

#### 404 (찾을 수 없음)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (원천 장애 / 파라미터 오류)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (원천 장애 / 파라미터 오류) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

### 참고(Notes)

- **`date`** 는 **발급일**입니다 (생년월일 아님).
- **404와 409의 의미**: 404는 공식 확인된 불일치에만 반환됩니다. 공식 정부 소스 장애 시에는 크레딧 차감 없이 **409 `Endpoint_out_of_service`** 가 반환됩니다.
- 민감 개인정보가 포함될 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
