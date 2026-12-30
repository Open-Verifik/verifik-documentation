# 비용 센터 조회

> id로 비용 센터 하나를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/retrieve-a-cost-center/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

계정의 비용 센터 하나를 반환합니다. 코드, 국가, 활성 여부가 포함됩니다.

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
  "id": "id_123456"
}
```

### Sample Responses

#### 404

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```

`data`는 [비용 센터 객체](/verifik-ko/resources/the-cost-center-object)입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers/{id}
```

- 경로 매개변수: `id`
