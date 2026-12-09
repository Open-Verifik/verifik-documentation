# 체크리스트 만들기

> 이름, 국가, 선택적 서비스로 Check List를 만듭니다
> Canonical docs: https://docs.verifik.co/verifik-ko/check-list/create-a-check-list/

### Endpoint

**POST** `https://api.verifik.co/v2/check-lists`

JWT의 클라이언트가 소유한 목록을 만듭니다. 응답 data 객체에 _id가 포함됩니다. 이후 GET, PUT, DELETE에 사용하려면 저장하세요. 기본 status는 draft입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 표시 이름. 앞뒤 공백 제거, 1–150자. Example: `KYC Colombia`. |
| `countries` | `string[]` | No | — | 운영 국가 이름 (예: Colombia). 중복은 제거됩니다. 기본값 []. |
| `domains` | `string[]` | No | — | 선택 탭: people, vehicles, businesses. 기본값 []. |
| `featureCodes` | `string[]` | No | — | 목록에 저장할 AppFeature code 값. 기본값 []. |
| `status` | `string` | No | — | draft(기본) 또는 active. 정리용 라벨이며 동작은 같습니다. |

### Example Request Body

```json
{
  "name": "KYC Colombia",
  "countries": [
    "Colombia"
  ],
  "domains": [],
  "featureCodes": [],
  "status": "draft"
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
      "Colombia"
    ],
    "domains": [],
    "featureCodes": [],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

#### 409 country mismatch

```json
{
  "message": "check_list_feature_country_mismatch",
  "code": "check_list_feature_country_mismatch"
}
```

인증된 클라이언트에 Check List를 만듭니다. `name`은 필수입니다. 국가, 도메인, feature 코드는 생성 시 선택 사항입니다. 서비스는 나중에 [체크리스트 수정](/verifik-ko/check-list/update-a-check-list)으로 추가할 수 있습니다.

목록을 저장해도 조회가 실행되지 않으며 크레딧이 차감되지 않습니다. Smart-Agent에서는 생성 후 대시보드로 돌아갑니다. 이 API는 새 문서를 즉시 반환합니다.

### Notes

- `name`만 필수입니다. 빈 목록을 만든 뒤 나중에 `featureCodes`를 추가할 수 있습니다.
- 국가는 보낸 그대로 저장됩니다 (예: `Colombia`). ISO 코드가 아닙니다.
- `status`는 서버 동작을 바꾸지 않습니다. 초안과 활성 목록 모두 동일하게 동작합니다.
- 알 수 없는 `domains` 값은 검증에 실패합니다. 허용 값: `people`, `vehicles`, `businesses`.
- 목록 생성은 크레딧을 쓰지 않습니다. 저장된 서비스를 실행하는 것은 일반 카탈로그 호출입니다.
- 체크리스트 실행 엔드포인트는 없습니다. [Check List](/verifik-ko/check-list)와 [SmartBatch](/verifik-ko/smart-batch)를 보세요.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/check-lists
```

- Body params: `name`, `countries`, `domains`, `featureCodes`, `status`
