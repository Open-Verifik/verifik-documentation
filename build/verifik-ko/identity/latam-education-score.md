# LATAM — 통합 교육·면허 점수

> 콜롬비아, 페루, 파나마, 멕시코, 칠레의 학위와 전문 면허를 점수화합니다. country와 신원 하나가 필수입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

응답에는 0–100의 educationScore, educationTier, highestLevel, hasActiveLicense, hasSanctions, credentials가 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | 필수. CO, PE, PA, MX, CL 또는 영어 이름 COLOMBIA, PERU, PANAMA, MEXICO, CHILE. |
| `documentNumber` | `string` | Conditional | — | 신원 하나가 필요합니다. 이 번호, licenseNumber, fullName, 또는 firstName과 lastName. Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | 전문 면허. 필수 신원으로 칩니다. Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | 전체 이름. 필수 신원으로 칩니다. Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (레코드 있음)

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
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
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
}
```

#### 404 (없음)

```json
{
  "code": "NotFound",
  "message": "Record not found."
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

**교육 점수**는 `CO`, `PE`, `PA`, `MX`, `CL`(영어 국가명도 가능)의 대학 학위와 전문 면허를 하나의 점수로 모읍니다. `country`는 필수입니다. 신원도 하나 보내야 합니다. `documentNumber`, `licenseNumber`, `fullName`, 또는 `firstName`과 `lastName`. 409 본문은 `MissingParameter`가 아니라 `{ "validationError": "..." }`입니다. 지원하지 않는 국가도 409입니다.

## 응답에 포함되는 값

- `educationScore`와 `educationTier`
- `highestLevel`과 `hasActiveLicense`
- `credentials`와 `checkedSources`

## 사용 사례

- 학위와 면허 출처로 채용을 순위화합니다.
- 점수 전에 국가를 요구합니다.
- 제재를 점수 감소로 읽습니다.

---

## API 레퍼런스

### 참고

- `country`는 필수입니다.
- 409는 `MissingParameter`가 아니라 `validationError`를 씁니다.
- 지원 국가는 CO, PE, PA, MX, CL입니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `country: "CO"`, `documentNumber: "80123456"` | educationScore와 등급이 있는 200. |
| 필수 값 누락 | Omit `country` | country 또는 신원이 없으면 409 `{ validationError }`. |
| 알 수 없는 값 | `country: "US"`, `documentNumber: "1"` | 국가 코드가 지원되지 않으면 409. |

401 when the bearer token is missing or rejected.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Query params: `country`, `documentNumber`, `licenseNumber`, `fullName`
