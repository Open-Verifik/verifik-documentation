# 플로리다주 운전면허

> GET /v2/usa/florida/driver-license. 플로리다주 운전면허 상태와 제한 사항을 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/driver-validation/florida-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

GET /v2/usa/florida/driver-license. 플로리다주 운전면허 상태와 제한 사항을 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 플로리다주 운전면허 번호. Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

운전면허 번호로 플로리다주에서 발급한 면허의 **상태, 제한, 보증, 지정 사항**을 확인합니다.

### 200 응답

```json
{
  "data": {
    "documentNumber": "B123-456-78-910-0",
    "status": "Valid",
    "restrictions": "None on Record",
    "endorsements": "None on Record",
    "designations": "None on Record"
  }
}
```

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`
