# HumanID 미리 보기

> 생체 확인을 수행하지 않고 HumanID의 메타데이터와 구성을 살펴봅니다
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/humanID-preview/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/preview`

생체 확인을 수행하거나 크레딧을 소모하지 않고 HumanID 토큰의 publicData, passwordLayer, requireLiveness 설정을 확인합니다.

- 무료 조회(0 크레딧)
- 생체 확인을 수행하지 않음

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `humanID` | `string` | Yes | — | 확인할 암호화된 HumanID 토큰. Example: `AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFF...`. |
| `os` | `string` | No | — | OS 힌트(선택 사항, `DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `verifierKey` | `string` | No | — | 추가 검증을 위한 선택적 검증자 키. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "humanID": "AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFFheQfYTmKQCUAJ99y4MWI..."
}
```

### Sample Responses

#### 200 OK

HumanID의 공개 메타데이터 및 보안 구성.

```json
{
  "data": {
    "passwordLayer": "WithPassword",
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "requireLiveness": true
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## 참고

- `passwordLayer`는 비밀번호 필요 여부를 나타냅니다(`WithPassword` 또는 `WithoutPassword`).
- 비공개 `metadata`는 암호화된 상태로 유지되며 `preview`에서 절대 반환되지 않습니다.
- 미리보기 호출에는 크레딧이 청구되지 않습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/human-id/preview
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `humanID`. 선택: `os`, `verifierKey`.
