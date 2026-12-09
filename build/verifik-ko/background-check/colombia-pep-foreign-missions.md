# 콜롬비아 — PEP 재외 공관

> 콜롬비아 재외 공관과 영사관 직원을 대조합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia-pep-foreign-missions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/pep/misiones-exterior`

일치하면 isPEP가 true이고 isForeignMissionOfficial도 true입니다. 이 명부에 없으면 HTTP 200이고 isPEP는 false이며 matches는 비어 있습니다. 404가 아닙니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 이름만으로 충분합니다. 디렉터리에 있으면 partyName, entityName, country도 받습니다. Example: `MARIA LOPEZ`. |
| `documentNumber` | `string` | Conditional | — | 식별자 4–30자. Example: `80123456`. |
| `documentType` | `string` | No | — | 선택: CC, NIT, CE, PAS, TI, CD. |

### Example Query

```json
{
  "fullName": "MARIA LOPEZ",
  "documentNumber": "80123456",
  "documentType": "CC"
}
```

### Sample Responses

#### 200 (레코드 있음)

```json
{
  "data": {
    "fullName": "MARIA LOPEZ",
    "documentNumber": "80123456",
    "isPEP": true,
    "isForeignMissionOfficial": true,
    "matches": [
      {
        "fullName": "MARIA LOPEZ"
      }
    ]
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
  "message": "At least one search parameter (documentNumber, fullName, partyName, entityName, or country) must be provided."
}
```

#### 200 (일치 없음)

```json
{
  "data": {
    "fullName": "CLEAN NAME",
    "isPEP": false,
    "isForeignMissionOfficial": false,
    "matches": []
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

콜롬비아 재외 공관과 영사관 직원을 대조합니다.

## 응답에 포함되는 값

- `isPEP`
- `isForeignMissionOfficial`
- `fullName`과 `documentNumber`
- 단순 미검출이면 빈 `matches`

## 사용 사례

- 온보딩 전에 콜롬비아 PEP 명부를 대조합니다.
- 미등재 인물을 HTTP 200으로 보관합니다.
- 이름 또는 문서 번호로 검색합니다.

---

## API 레퍼런스

### 참고

- 단순 미검출은 `isPEP`가 false인 HTTP 200입니다.
- 검색 값을 하나 이상 보냅니다.
- 그 200을 404로 매핑하지 않습니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `fullName: "MARIA LOPEZ"` | 일치하면 isPEP가 true인 200. |
| 필수 값 누락 | Omit every search value | 검색 값이 없으면 409. |
| 알 수 없는 값 | `fullName: "CLEAN NAME"` | isPEP가 false인 200. 단순 미검출은 404가 아닙니다. |

401 when the bearer token is missing or rejected.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/pep/misiones-exterior
```

- Query params: `fullName`, `documentNumber`, `documentType`
