# 비용 센터 목록

> 계정의 비용 센터를 나열합니다. 활성 상태, 국가, 페이지로 거를 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

계정의 비용 센터를 반환합니다. 국가, 그다음 이름 순입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `string` | No | — | 타입: boolean true는 활성만, false는 비활성만 반환합니다. 생략하면 둘 다 반환합니다. |
| `country` | `string` | No | — | 타입: string ISO-2 국가 코드. 예: ES. |
| `page` | `string` | No | — | 타입: number 페이지 번호. 1부터. |

### Sample Responses

#### 409

```json
{
  "message": "\"limit\" must be less than or equal to 100",
  "code": "MissingParameter"
}
```

`data`의 각 항목은 [비용 센터 객체](/verifik-ko/resources/the-cost-center-object)입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- 쿼리 매개변수: `active`, `country`, `page`
