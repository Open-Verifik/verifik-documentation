# HumanID QR 코드 암호화

> HumanID를 생성하고 QR 코드에 담습니다
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/humanID-encrypt-qr-code/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt-qr-code`

영지식 HumanID 검증 가능 자격증명을 생성하고, 오프라인 공유, 모바일 지갑, 물리적 출입 카드에 사용할 수 있도록 스캔 가능한 base64 PNG QR 코드(humanIDQR)에 담아 반환합니다.

- Base64 PNG QR 반환(humanIDQR)
- 생체 템플릿 저장 없음

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | HumanID와 함께 저장되는 공개 문자열 키-값 맵. |
| `metadata` | `object` | Yes | — | HumanID에 암호화되어 저장되는 비공개 문자열 키-값 맵. |
| `faceBase64` | `string` | Yes | — | Base64로 인코딩된 얼굴 이미지. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 촬영 운영 체제(`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | 고유한 영숫자 식별자(공백이나 특수 문자 불가). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | 나중에 복호화할 때 실제 얼굴을 요구합니다. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | HumanID를 생성할 때 실제 얼굴을 요구합니다. |
| `tolerance` | `string` | No | `HARDENED` | 라이브니스 위조 방지 엄격도. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | 비밀번호 보호 계층(선택 사항). |
| `storageProvider` | `string` | No | `ipfs` | IPFS(`ipfs`) 또는 Verifik 관리형 클라우드 저장소(`cloud`)에 저장하거나, Verifik에 저장하지 않고 반환합니다(`none`). Values: `ipfs`, `cloud`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "tolerance": "HARDENED",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO"
  },
  "metadata": {
    "documentNumber": "1020304050"
  },
  "requireLiveness": false
}
```

### Sample Responses

#### 200 OK

Base64 PNG QR 코드 데이터 URI(humanIDQR)와 IPFS 메타데이터.

```json
{
  "data": {
    "humanIDQR": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAI...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "IpfsHash": "bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "PinSize": 14231,
      "pinned": true,
      "metadata": [
        "role",
        "country"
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

#### 409 MissingParameter

```json
{
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## 참고

- `humanIDQR`은 웹/모바일 UI에 바로 표시하거나 PNG 파일로 저장할 수 있는 `data:image/png;base64,...` 이미지입니다.
- `POST /v2/human-id/encrypt`와 완전히 동일한 암호화된 영지식 페이로드를 포함합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v2/human-id/encrypt-qr-code
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문: `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`.
