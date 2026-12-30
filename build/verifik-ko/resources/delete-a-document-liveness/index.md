# 문서 라이브니스 검증 삭제

> 저장된 문서 라이브니스 검증 레코드를 영구 삭제하고 연결된 문서 이미지를 비공개 객체 스토리지에서 제거합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-document-liveness/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

인증된 클라이언트가 소유한 문서 라이브니스 레코드를 영구 삭제합니다. saveImage: true로 생성된 경우 Verifik은 저장된 문서 이미지 객체도 비공개 스토리지에서 제거합니다.

- 되돌릴 수 없는 영구 제거
- 저장된 이미지 및 메타데이터 제거

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 문서 라이브니스 레코드의 24자리 16진수 MongoDB ObjectId입니다. 형식이 잘못된 ID는 `400:invalid_id`를 반환합니다. Example: `69001b0d3440483cbaae2d68`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

문서 라이브니스 레코드 삭제 확인.

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

잘못된 형식의 ObjectId 매개변수.

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Forbidden

직원/토큰에 삭제 권한이 없습니다.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 Not Found

레코드를 찾을 수 없거나 다른 테넌트가 소유하고 있습니다.

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **WARNING: 영구 작업**
삭제는 되돌릴 수 없으며 검증 레코드와 이에 연결된 저장 이미지 파일이 즉시 제거됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/document-liveness/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id`(24자리 16진수 ObjectId, 필수)
