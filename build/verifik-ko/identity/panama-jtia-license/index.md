# 파나마 — 공학·건축 면허 (JTIA)

> 시민증, 면허 또는 이름으로 JTIA 공학·건축·기술 면허를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/panama-jtia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/professional/jtia`

일치에는 정규화된 시민증, 이름, 면허, 상태가 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 파나마 시민증. cedula로도 받습니다. API가 정규화합니다(예: 8-224-2444). |
| `licenseNumber` | `string` | Conditional | — | 적격 또는 면허. 별칭 idoneidad. Example: `JTIA-100`. |
| `fullName` | `string` | Conditional | — | 이름 3–160자. 이것만으로 충분합니다. Example: `ANA RUIZ`. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "licenseNumber": "JTIA-100",
  "fullName": "ANA RUIZ"
}
```

### Sample Responses

#### 200 (레코드 있음)

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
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
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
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

**JTIA 면허** 조회는 엔지니어, 건축가, 기술자의 적격을 읽습니다. `documentNumber`(또는 `cedula`), `licenseNumber`(또는 `idoneidad`), `fullName` 중 하나를 보냅니다. 정규화할 수 없는 시민증은 409입니다. 이사회에 행이 없으면 404 `NotFound`입니다.

## 응답에 포함되는 값

- 정규화된 시민증
- `licenseNumber`와 `fullName`
- `status`

## 사용 사례

- 건축 허가 전에 엔지니어를 확인합니다.
- 면허 번호가 없으면 시민증으로 검색합니다.
- 계약서만 있으면 이름으로 검색합니다.

---

## API 레퍼런스

### 참고

- 시민증, 면허 또는 이름을 보냅니다.
- 형식이 틀린 시민증은 409입니다.
- JTIA 행이 없으면 404 `NotFound`입니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `documentNumber: "8-224-2444"` | 정규화된 시민증과 면허가 있는 200. |
| 필수 값 누락 | Omit cédula, license, and name | 409 MissingParameter. |
| 알 수 없는 값 | `documentNumber: "1-1-1"` | 시민증을 정규화할 수 없으면 409, JTIA에 행이 없으면 404. |

401 when the bearer token is missing or rejected.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/pa/professional/jtia
```

- Query params: `documentNumber`, `licenseNumber`, `fullName`
