# 플로리다주 운전면허

> GET /v2/usa/florida/driver-license. 플로리다주 운전면허 상태와 제한 사항을 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/driver-validation/florida-driver-license/

운전면허 번호로 플로리다주에서 발급한 면허의 **상태, 제한, 보증, 지정 사항**을 확인합니다.

### 엔드포인트

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

### 헤더

| 이름 | 값 |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### 매개변수

| 이름 | 형식 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | 예 | 플로리다주 운전면허 번호. | `B123-456-78-910-0` |

### 요청

```bash
curl "https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=B123-456-78-910-0" \
  -H "Authorization: Bearer <token>"
```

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
