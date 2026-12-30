# HumanID 복호화

> 새 얼굴 이미지와 비교하여 HumanID를 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/humanID-decrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/decrypt`

원시 생체 템플릿을 저장하거나 노출하지 않고, 새로 캡처한 실시간 얼굴로 영지식 HumanID 증명을 확인하고 비공개 메타데이터를 복호화합니다.

- 영지식 생체 확인
- 월간 활성 사용자 기준 과금

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faceBase64` | `string` | Yes | — | HumanID 소유자의 Base64 인코딩 얼굴 이미지. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 촬영 운영 체제(`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `humanID` | `string` | Yes | — | `POST /v2/human-id/encrypt`가 반환한 암호화된 HumanID 토큰. Example: `A39T6XGv2ld+/lwCeB11tcXKFUE2+4Lk...`. |
| `password` | `string` | No | — | 암호화 시 비밀번호를 설정한 경우 해당 비밀번호. Example: `StrongPass#2026`. |
| `verifierKey` | `string` | No | — | 검증자 키(선택 사항). |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8..."
}
```

### Sample Responses

#### 200 OK

확인된 소유자와 복호화된 비공개 메타데이터.

```json
{
  "data": {
    "identifier": "613375a1eab2fe08527f81e2_zk_usr88421_93558",
    "metadata": {
      "documentNumber": "1020304050",
      "recoveryPhrase": "example-encrypted-payload"
    },
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "faceCropBase64": "/9j/4AAQSkZJRgABAgAAAQABAAD...",
    "difficulty": "EASY"
  },
  "credits": null,
  "charged": false,
  "requiredLiveness": false
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

```json
{
  "message": "Access Forbidden",
  "code": "FORBIDDEN"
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

- `metadata`에는 확인된 얼굴 소유자만 접근할 수 있는 복호화된 비공개 필드가 포함됩니다.
- `difficulty`는 확인 난이도(`EASY`, `MEDIUM`, `HARD`)를 나타냅니다.
- 크레딧은 개별 복호화 건이 아니라 활성 사용자당 매월 청구됩니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/human-id/decrypt
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `faceBase64`, `os`, `humanID`. 선택: `password`, `verifierKey`.
