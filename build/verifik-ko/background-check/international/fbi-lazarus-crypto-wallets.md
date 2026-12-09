# 감시 목록 — FBI Lazarus 암호자산 지갑

> FBI Lazarus 그룹 암호자산 지갑 목록에 지갑 주소를 대조합니다. 주소는 fullName에 넣습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/fbi-lazarus-crypto-wallets/

### Endpoint

**GET** `https://api.verifik.co/v2/crypto/fbi-lazarus`

일치하면 foundInCryptoFbiLazarus가 true이고 details가 채워집니다. 목록에 없으면 HTTP 200이고 foundInCryptoFbiLazarus는 false이며 details는 비어 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 이름. 지갑 목록이면 주소. 이것만으로 충분합니다. Example: `SAMPLE NAME`. |
| `documentType` | `string` | Conditional | — | fullName을 생략하면 documentNumber와 함께 필수입니다. 이름 없는 CPF는 dateOfBirth도 필요합니다. |
| `documentNumber` | `string` | Conditional | — | fullName을 생략하면 documentType과 함께 보내는 5자 이상 식별자. Example: `12345678901`. |
| `dateOfBirth` | `string` | Conditional | — | fullName을 생략하고 CPF, CI, CCPA, DUI, CCUY일 때 필수입니다. Example: `1990-01-15`. |

### Example Query

```json
{
  "fullName": "0x1111111111111111111111111111111111111111",
  "documentType": "CPF",
  "documentNumber": "12345678901",
  "dateOfBirth": "1990-01-15"
}
```

### Sample Responses

#### 200 (레코드 있음)

```json
{
  "data": {
    "fullName": "0x1111111111111111111111111111111111111111",
    "foundInCryptoFbiLazarus": true,
    "details": {
      "listName": "Watchlist — FBI Lazarus crypto wallets"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (파라미터 누락)

```json
{
  "code": "MissingParameter",
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (일치 없음)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoFbiLazarus": false,
    "details": {}
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (인증 실패)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (원천 사용 불가)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

FBI Lazarus 그룹 암호자산 지갑 목록에 지갑 주소를 대조합니다. 주소는 fullName에 넣습니다.

## 응답에 포함되는 값

- `foundInCryptoFbiLazarus`
- 일치 시 `details`
- `fullName`

## 사용 사례

- 지급이나 온보딩 전에 대조합니다.
- false 플래그를 깨끗한 200으로 다룹니다.
- 이름, 또는 문서 유형과 번호를 보냅니다.

---

## API 레퍼런스

### 참고

- `fullName`, 또는 `documentType`과 `documentNumber`를 보냅니다.
- 미등재는 `foundInCryptoFbiLazarus`가 false인 HTTP 200입니다.
- 이름 없는 CPF는 `dateOfBirth`도 필요합니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `fullName: "0x1111111111111111111111111111111111111111"` | 목록이 일치하면 foundInCryptoFbiLazarus이 true인 200. |
| 필수 값 누락 | Omit fullName and the document pair | fullName과 문서 쌍이 없으면 409. |
| 알 수 없는 값 | `fullName: "CLEAN SAMPLE"` | 단순히 없으면 foundInCryptoFbiLazarus이 false인 200. |

401 when the bearer token is missing or rejected.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/crypto/fbi-lazarus
```

- Query params: `fullName`, `documentType`, `documentNumber`, `dateOfBirth`
