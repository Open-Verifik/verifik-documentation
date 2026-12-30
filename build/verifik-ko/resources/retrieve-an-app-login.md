# 앱 로그인 조회

> ID로 단일 앱 로그인 레코드를 조회하며, 필드를 선택적으로 채울 수 있습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-an-app-login/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins/{id}`

ID로 단일 앱 로그인 레코드를 조회하며, 필드를 선택적으로 채울 수 있습니다

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 조회할 앱 로그인 레코드의 고유 ID |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | 채울 검증 필드를 지정하는 배열(예: biometricValidation) |

### Example Path Parameters

```json
{
  "id": "66e464acbad79f3a380d408f"
}
```

### Example Query

```json
{
  "populates[]": [
    "biometricValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "66e464acbad79f3a380d408f",
    "client": "613375a1eab2fe08527f81e2",
    "name": "",
    "status": "pending",
    "project": "6266193db77ccc8111730c90",
    "projectFlow": "658ed28b0990f300134d7b78",
    "type": "faceliveness",
    "biometricValidation": "66e464acbad79f3a380d408d",
    "accessControlLog": "66e464acbad79f3a380d4090",
    "updatedAt": "2024-09-13T16:13:32.942Z",
    "createdAt": "2024-09-13T16:13:32.942Z",
    "__v": 0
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

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/app-logins/{id}
```

- 경로 매개변수: `id`
- 쿼리 매개변수: `populates[]`
