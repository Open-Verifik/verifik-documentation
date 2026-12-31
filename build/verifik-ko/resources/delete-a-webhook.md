# 웹훅 삭제

> 특정 웹훅을 영구 삭제합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-webhook/

### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

특정 웹훅을 삭제하려면 {id}를 삭제할 웹훅의 고유 식별자로 바꿔 엔드포인트에 DELETE 요청을 보내세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 고유 ID 경로 매개변수. |

### Example Path Parameters

```json
{
  "id": "66df1c0ad08b9d244bd1c806"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df1c0ad08b9d244bd1c806",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df1c0ad08b9d244bd1c805"
    },
    "updatedAt": "2024-09-09T16:02:18.713Z",
    "createdAt": "2024-09-09T16:02:18.713Z",
    "__v": 0
  }
}
```

#### 오류

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/webhooks/{id}
```

- 경로 매개변수: `id`
