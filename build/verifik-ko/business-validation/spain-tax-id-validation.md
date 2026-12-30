# 스페인 — 세금 ID 검증(NIF / NIE / CIF)

> 암호화 체크섬 검증, 법인 유형 분류, VIES 등록 상태와 함께 스페인 납세자 식별 코드(NIF, NIE, CIF)를 검증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/spain-tax-id-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/es/tax-id/validate`

공식 암호 검증 공식과 세무 당국의 공식 데이터베이스를 기준으로 스페인 납세자 식별자를 검증합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 검증할 스페인 납세자 식별자(예: A28015865, 12345678Z, Y1234567X). |
| `documentType` | `string` | No | — | 명시적인 문서 분류(NIF, NIE 또는 CIF). 생략하면 서비스가 구문을 바탕으로 유형을 자동 추론합니다. |

### Example Query

```json
{
  "documentNumber": "A28015865",
  "documentType": "CIF"
}
```

### Sample Responses

#### 200 (Valid Corporate CIF)

```json
{
  "data": {
    "valid": true,
    "documentNumber": "A28015865",
    "documentType": "CIF",
    "category": "CORPORATION_CIF",
    "entityTypeDescription": "Sociedad Anónima",
    "province": "Madrid",
    "viesRegistered": true,
    "businessName": "TELEFONICA SA"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid Checksum)

```json
{
  "data": {
    "valid": false,
    "documentNumber": "A28015869",
    "documentType": "CIF",
    "category": "INVALID_CHECKSUM",
    "entityTypeDescription": null,
    "province": null,
    "viesRegistered": false,
    "businessName": null
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official tax authority service is temporarily unavailable. Please retry shortly."
}
```

**스페인 납세자 번호 검증 API**는 스페인 납세자 식별 코드를 인증하여 일반 시민(*NIF*), 외국인 거주자(*NIE*), 법인(*CIF*)을 확인합니다.

이 서비스는 공식 검증 숫자 알고리즘(개인 NIF/NIE의 모듈로 23 검증 문자 및 법인 CIF의 모듈로 11 체크섬)을 평가하고, 법적 형태와 설립 주(province)를 분류하며, 유럽 VIES 데이터베이스에서 등록 여부를 교차 확인합니다.

---

## API 참조

### 참고

- **CIF의 법인 유형:** 첫 글자는 법적 형태를 나타냅니다(`A`: Sociedad Anónima, `B`: Sociedad de Responsabilidad Limitada, `C`: Sociedad Colectiva, `G`: Asociaciones 등).
- **주(province) 판별:** 숫자 블록의 처음 두 자리는 설립 지역의 주 지청을 나타냅니다(예: `28`은 마드리드, `08`은 바르셀로나).
- **VIES 등록:** `viesRegistered` 플래그는 해당 법인이 공식 세무 당국에 EU 역내 VAT 사업자로 유효하게 등록되어 있는지 나타냅니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **유효한 법인 CIF(Sociedad Anónima)** | `documentNumber: "A28015865"` | `200 OK` — `valid: true`, `documentType: "CIF"`, `entityTypeDescription: "Sociedad Anónima"`, `province: "Madrid"`, `businessName: "TELEFONICA SA"` |
| **유효한 개인 DNI / NIF** | `documentNumber: "12345678Z"` | `200 OK` — `valid: true`, `documentType: "NIF"`, `category: "INDIVIDUAL_DNI"` |
| **유효하지 않은 검증 숫자** | `documentNumber: "A28015860"` | `200 OK` — `valid: false`, `expectedCheckCharacter: "5"` |
| **찾을 수 없음** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **매개변수 누락** | `documentNumber` 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/es/tax-id/validate
```

- 쿼리 매개변수: `documentNumber`, `documentType`
