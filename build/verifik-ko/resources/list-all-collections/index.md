# 모든 컬렉션 목록 조회

> 특정 클라이언트가 생성한 모든 컬렉션을 조회합니다. 필요한 매개변수는 액세스 토큰뿐입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-collections/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections`

인증된 클라이언트가 소유한 모든 얼굴 인식 컬렉션을 조회합니다. 쿼리 또는 경로 매개변수는 필요하지 않으며, 범위는 Bearer 토큰에서 결정됩니다.

- 무료 읽기 호출(0 크레딧)
- 토큰 범위 목록

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200 OK

클라이언트가 볼 수 있는 컬렉션 배열입니다.

```json
{
  "data": [
    {
      "_id": "65b9592267cc4f096dbe743d",
      "deleted": false,
      "name": "Ejemplo Ene 30",
      "project": "65b955fe0577440932c77481",
      "description": "default collection for project 65b955fe0577440932c77481",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
      "updatedAt": "2024-01-30T20:16:34.841Z",
      "createdAt": "2024-01-30T20:16:34.841Z",
      "__v": 0
    },
    {
      "_id": "65c2a9364d8e8d3917eaf383",
      "deleted": false,
      "name": "Ejemplo Feb 6",
      "project": "65c2a9271ff6bd3955eececd",
      "description": "default collection for project 65c2a9271ff6bd3955eececd",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "548574d7-748c-4a75-8838-aa9aa59b00d5",
      "updatedAt": "2024-02-06T21:48:39.240Z",
      "createdAt": "2024-02-06T21:48:39.240Z",
      "__v": 0
    }
  ]
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

## 참고

- **인증**: Bearer 토큰에 따라 어느 클라이언트의 컬렉션이 반환되는지 결정됩니다.
- **구조**: 성공 응답은 배열을 `data`에 담아 반환합니다.
- **필터링**: 이 엔드포인트는 인증된 클라이언트가 볼 수 있는 모든 컬렉션을 반환합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/face-recognition/collections
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
