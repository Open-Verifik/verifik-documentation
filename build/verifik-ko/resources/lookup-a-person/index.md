# 이름으로 사람 조회

> 이름과 선택적 생년월일로 사람 레코드를 찾습니다 (Mongo 메타데이터, 1:N 얼굴 검색 아님)
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

이미 저장된 사람을 이름(필수)과 선택적 생년월일로 찾습니다. 생성 API가 412 person_already_set을 반환했거나 등록 전에 사람 _id와 컬렉션 code를 1:N 얼굴 검색 없이 가져와야 할 때 사용하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 부분 또는 전체 이름 (숫자 제거 후 최소 3자). 대소문자 구분 없는 contains. Example: `Maria Perez`. |
| `dateofbirth` | `string` | No | — | YYYY-MM-DD. 지정하면 해당 날짜로 좁힙니다. |
| `page` | `number` | No | `1` | 페이지 번호 (기본값: 1). |
| `limit` | `number` | No | `20` | 페이지 크기 (기본값: 20, 최대: 100). |

### Example Query

```json
{
  "name": "Maria Perez",
  "date_of_birth": "1994-02-07",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Notes

- 이름 일부와 선택적 생년월일을 알고 있을 때는 1:N 검색보다 이 헬퍼(또는 `412 person_already_set`의 `data`)를 사용하세요. 둘 다 `thumbnails`를 포함하므로 새로 찍은 사진 옆에 등록된 얼굴을 보여줄 수 있습니다.
- 이름만으로도 충분합니다 (`name=Maria`). 같은 이름을 가진 사람이 많으면 `date_of_birth`를 추가하세요.
- `POST /v2/face-recognition/persons`의 유일성도 얼굴 유사도가 아니라 컬렉션 내 **이름 + 생년월일**입니다.
- `collections[].code`가 얼굴 검색의 `collection_id`입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Query params: `name`, `dateofbirth`, `page`, `limit`
