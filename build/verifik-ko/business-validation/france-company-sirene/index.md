# 프랑스 — SIRENE 기업 등록부

> SIREN, SIRET 또는 법인명을 사용하여 공식 SIRENE 등록부 데이터로 프랑스 법인과 사업장을 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/france-company-sirene/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/company`

SIREN 식별자, SIRET 지점 번호 또는 법인명으로 프랑스 공식 기업 등록부를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 9자리 법인 SIREN 또는 14자리 사업장 SIRET(예: 775670417). companyName을 생략하면 필수입니다. |
| `companyName` | `string` | Conditional | — | 공식 법인명 또는 등록 상호(예: LVMH). documentNumber를 생략하면 필수입니다. |

### Example Query

```json
{
  "documentNumber": "775670417"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "siren": "775670417",
    "siret": "77567041700051",
    "vatNumber": "FR81775670417",
    "businessName": "LVMH MOET HENNESSY LOUIS VUITTON",
    "status": "ACTIVE",
    "headquarters": {
      "address": "22 AVENUE MONTAIGNE",
      "postalCode": "75008",
      "city": "PARIS",
      "country": "FRANCE"
    },
    "officers": [
      {
        "role": "Président du Conseil d'Administration",
        "name": "ARNAULT BERNARD"
      }
    ],
    "financials": [
      {
        "year": 2023,
        "revenue": 86153000000,
        "netIncome": 15174000000,
        "currency": "EUR"
      }
    ]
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
  "message": "Either documentNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No French corporate record found for the provided identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

**프랑스 기업 확인 API**는 프랑스 공식 기업 등록부(SIRENE 디렉터리)에 연결하여 프랑스 관할권에서 운영되는 회사, 자회사, 실제 사업장을 인증합니다.

법인 상태, 9자리 SIREN 코드, 14자리 SIRET 식별자, 유럽 VAT 번호, 기업 지배구조상의 임원, 연간 재무 공시를 확인하여 자동화된 KYB 및 공급업체 실사를 지원합니다.

---

## API 참조

### 참고

- **SIREN과 SIRET:** **SIREN**은 전체 법인에 부여되는 고유한 9자리 식별자입니다. **SIRET**은 9자리 SIREN에 개별 지점이나 시설을 나타내는 5자리 NIC(*Numéro Interne de Classement*)를 더한 14자리 번호입니다.
- **EU 역내 VAT 계산:** 프랑스에서 유럽 VAT 식별 번호는 모듈로 97 연산을 통해 SIREN 코드에서 직접 도출됩니다: `FR + [12 + 3 * (SIREN % 97)] % 97 + SIREN`.
- **기업 지배구조:** `officers` 배열에는 공식 기업 등록부에 신고된 법적 대표자, 대표이사(*Directeurs Généraux*), 이사회 구성원이 포함됩니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **활동 중인 프랑스 법인(SIREN 기준)** | `documentNumber: "775670417"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `siret: "77567041700051"`, `vatNumber: "FR81775670417"`, 임원 및 재무 정보 |
| **활동 중인 프랑스 법인(이름 기준)** | `companyName: "LVMH"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `status: "ACTIVE"` |
| **찾을 수 없음** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **매개변수 누락** | `documentNumber`와 `companyName` 모두 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/fr/company
```

- 쿼리 매개변수: `documentNumber`, `companyName`
