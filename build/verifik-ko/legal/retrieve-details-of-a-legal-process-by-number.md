# 🇨🇴 콜롬비아 — 사법 절차 세부 정보

> 사법 절차 번호로 콜롬비아 특정 사건의 상세(당사자·조치)를 조회합니다 (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso`

processNumber 를 경로 마지막 세그먼트로 붙입니다. 보통 사법 절차 목록의 llaveProceso 입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | 경로 파라미터. 최소 7자, 공백 제거. |

### Sample Responses

#### 200

```json
{
  "data": {
    "processNumber": "18738473",
    "details": {},
    "subjects": [],
    "actions": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 30, 2022 1:26 PM"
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
  "message": "\"processNumber\" length must be at least 7 characters long"
}
```

### 참고(Notes)

- **`processNumber`** 는 **경로**에 붙습니다(API Explorer UI는 `processNumber` 필드로 표시될 수 있음).
- **409** 는 누락·형식 오류(7자 미만 등)일 때 흔합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

- Query params: `processNumber`
