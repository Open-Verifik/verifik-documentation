# 웹훅 업데이트

> 기존 웹훅 설정을 업데이트합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/update-a-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

기존 웹훅을 업데이트하는 메서드입니다. 웹훅이 정상적으로 생성될 때 만들어지는 _id 매개변수가 필요합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 고유 ID 경로 매개변수. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 웹훅의 새 이름. Example: `Updated webhook name`. |
| `url` | `string` | No | — | POST 호출을 받을 URL을 변경할 수 있습니다. Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | 웹훅의 새 설명. Example: `Updated description`. |
| `link` | `array` | No | — | 이 웹훅을 연결할 projectFlows 배열. |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Updated webhook name",
  "description": "업데이트된 설명"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66de320d6a5c6ef0e02d4223",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Updated webhook name",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66de320d6a5c6ef0e02d4222"
    },
    "updatedAt": "2024-09-08T23:23:57.678Z",
    "createdAt": "2024-09-08T23:23:57.678Z",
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
PUT https://api.verifik.co/v2/webhooks/{id}
```

- 경로 매개변수: `id`
- 본문 매개변수: `name`, `url`, `description`, `link`
