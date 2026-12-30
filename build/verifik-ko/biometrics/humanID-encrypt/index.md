# HumanID 암호화

> 메타데이터를 암호화하고 IPFS에 저장하여 HumanID(검증 가능 자격증명)를 생성합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/humanID-encrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt`

생체 템플릿을 디스크에 저장하지 않고 비공개 메타데이터를 소유자의 얼굴에 직접 암호화하여 영지식 HumanID 검증 가능 자격증명을 생성합니다. 암호화된 증명을 선택적으로 IPFS에 고정(pin)할 수 있습니다.

- 생체 템플릿 저장 없음
- IPFS 고정(선택 사항)
- zelf.world의 ZK 암호화 기술 사용

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | HumanID와 함께 저장되는 공개 키-값 맵(문자열 값만 가능). |
| `metadata` | `object` | Yes | — | HumanID에 암호화되어 저장되는 비공개 키-값 맵(문자열 값만 가능). |
| `faceBase64` | `string` | Yes | — | 소유자의 Base64 인코딩 얼굴 이미지. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 촬영 운영 체제(`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | 고유한 영숫자 식별자(공백이나 특수 문자 불가). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | 나중에 이 HumanID를 복호화할 때 실제 얼굴을 요구합니다. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | HumanID를 생성할 때 실제 얼굴 확인을 요구합니다. |
| `tolerance` | `string` | No | `HARDENED` | 라이브니스 위조 방지의 엄격도. `requireLiveness`가 `true`이면 기본값은 `HARDENED`입니다. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | 보안을 강화하기 위한 선택적 비밀번호 계층. Example: `StrongPass#2026`. |
| `referenceFaceBase64` | `string` | No | — | 참조 얼굴 이미지(선택 사항). |
| `verifierKey` | `string` | No | — | 검증자 키(선택 사항). |
| `storageProvider` | `string` | No | `ipfs` | IPFS에 저장하거나(`ipfs`) Verifik에 저장하지 않고 반환합니다(`none`). Values: `ipfs`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "requireLiveness": false,
  "tolerance": "HARDENED",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO",
    "kycTier": "level_2"
  },
  "metadata": {
    "documentNumber": "1020304050",
    "recoveryPhrase": "example-encrypted-payload"
  }
}
```

### Sample Responses

#### 200 OK

암호화된 HumanID 토큰, IPFS 고정 메타데이터, 크레딧 사용 기록.

```json
{
  "data": {
    "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "IpfsHash": "bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "PinSize": 965,
      "pinned": true,
      "metadata": [
        "role",
        "country",
        "kycTier"
      ]
    }
  },
  "credits": {
    "amount": -0.84,
    "status": "approved",
    "product": "humanAuthn"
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
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## 참고

- HumanAuthn은 [zelf.world](https://zelf.world)의 암호화를 사용합니다. Verifik 제품 필드는 `humanID`입니다.
- `humanID` 토큰에는 얼굴 소유자만 접근할 수 있는 암호화된 비공개 `metadata`가 포함됩니다.
- `identifier`는 영숫자만 사용할 수 있으며, `publicData`와 `metadata`는 문자열 키-값 쌍만 허용합니다.
- `tolerance`를 사용하세요(`livenessLevel`은 이 프록시에서 무시됩니다).

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/human-id/encrypt
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`. 선택: `livenessDetectionPriorCreation`, `tolerance`, `password`, `referenceFaceBase64`, `verifierKey`, `storageProvider`.
