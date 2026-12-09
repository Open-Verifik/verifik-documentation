# 체크리스트 삭제

> 소유한 Check List를 삭제하고 제거된 문서를 받습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/check-list/delete-a-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

클라이언트의 컬렉션에서 목록을 제거하고 삭제된 문서를 반환합니다. 이 호출 이후 같은 id에 대한 GET / PUT / DELETE는 404를 반환합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 생성 또는 목록에서 받은 Check List ObjectId. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia",
      "Chile"
    ],
    "domains": [
      "people"
    ],
    "featureCodes": [
      "co-cedula"
    ],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:33:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "check_list_not_found",
  "code": "check_list_not_found"
}
```

소유한 Check List를 삭제합니다. API는 삭제된 문서를 `{ data }`로 반환합니다. 잘못된 ObjectId, 없는 목록, 다른 클라이언트가 소유한 목록은 `404`를 반환합니다.

삭제는 조회를 실행하지 않으며 크레딧을 쓰지 않습니다. 같은 feature 코드를 사용한 카탈로그 기록과 SmartBatch 작업은 제거되지 않습니다.

### Notes

- `200` 본문은 삭제된 문서이며, 빈 객체가 아닙니다.
- 잘못된 ObjectId와 다른 클라이언트의 목록 모두 `404` (`check_list_not_found`)입니다.
- 삭제는 크레딧을 쓰지 않으며 카탈로그 또는 SmartBatch 작업을 취소하지 않습니다.
- 체크리스트 실행 엔드포인트는 없습니다. [Check List](/verifik-ko/check-list)와 [SmartBatch](/verifik-ko/smart-batch)를 보세요.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
