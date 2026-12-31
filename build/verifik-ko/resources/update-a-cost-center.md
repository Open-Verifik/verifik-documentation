# 비용 센터 수정

> 비용 센터의 이름, 코드, 국가 또는 활성 상태를 바꿉니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/update-a-cost-center/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

비용 센터 하나를 수정합니다. 바꿀 필드만 보냅니다. 이미 기록된 요청은 당시의 비용 센터를 유지합니다.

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
| `name` | `string` | No | — | 타입: string 표시 이름. 최대 120자. |
| `code` | `string` | No | — | 타입: string 새 헤더 값. 문자, 숫자, ., -, _. 최대 60자. 계정당 고유. |
| `country` | `string` | No | — | 타입: string ISO-2 국가 코드. |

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

#### 200

```json
{
  "message": "cost_center_code_taken",
  "code": "Conflict"
}
```

`data`는 갱신된 [비용 센터 객체](/verifik-ko/resources/the-cost-center-object)입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- 경로 매개변수: `id`
- 본문 매개변수: `name`, `code`, `country`
