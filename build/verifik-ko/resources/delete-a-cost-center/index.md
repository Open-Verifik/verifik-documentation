# 비용 센터 비활성화

> 비용 센터를 비활성화해 새 요청에 지정되지 않게 합니다. 사용 기록은 남습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-cost-center/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

비용 센터를 비활성화합니다. 기록은 삭제되지 않습니다. active가 false가 되고 사용 기록은 그대로 남습니다. 새 요청은 이 센터를 쓸 수 없습니다.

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

다시 켜려면 [비용 센터 수정](/verifik-ko/resources/update-a-cost-center)에 `active: true`를 보냅니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- 경로 매개변수: `id`
