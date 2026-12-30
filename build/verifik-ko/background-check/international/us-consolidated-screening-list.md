# U.S. Consolidated Screening List(CSL)

> 미국 상무부, 국무부, 재무부가 관리하는 12개 연방 수출 통제 및 거래 제한 대상 목록에서 개인과 회사를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/us-consolidated-screening-list/

### Endpoint

**GET** `https://api.verifik.co/v2/csl`

미국 상무부, 국무부, 재무부가 관리하는 12개 연방 수출 통제 및 거래 제한 대상 목록에서 개인과 회사를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 기업의 전체 법인명 또는 개인 이름(예: HUAWEI TECHNOLOGIES). |
| `documentNumber` | `string` | Conditional | — | 납세자 번호, 국가 등록 번호 또는 여권 번호. |
| `documentType` | `string` | No | — | 문서 유형(예: NIT, PAS, EIN). |

### Example Query

```json
{
  "fullName": "HUAWEI TECHNOLOGIES"
}
```

### Sample Responses

#### 200 (Target Found on CSL)

```json
{
  "data": {
    "fullName": "HUAWEI TECHNOLOGIES CO., LTD.",
    "foundInCSL": true,
    "totalMatches": 1,
    "details": {
      "sourceList": "BIS Entity List (EL)",
      "entityId": "CSL-83921",
      "name": "Huawei Technologies Co., Ltd.",
      "type": "Entity",
      "programs": [
        "EAR Part 744 Supp. 4"
      ],
      "federalRegisterNotice": "84 FR 22961",
      "standardOrder": "For all items subject to the EAR, see license requirement specifics in 744.11.",
      "addresses": [
        {
          "address": "Bantian, Longgang District",
          "city": "Shenzhen",
          "country": "China"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not on CSL)

```json
{
  "data": {
    "fullName": "ACME LOGISTICS CORP",
    "foundInCSL": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

> **INFO: 요금 및 과금 안내**
- **이름 조회 (`fullName` 포함):** 문서 파라미터가 함께 전달되어도 `world_api_csl`(표준 요금 **$0.10**)로 과금됩니다.
- **문서 조회 (`fullName` 없이 `documentType` + `documentNumber` 전달):** 공식 이름을 먼저 조회한 뒤 미국 CSL 명단을 확인하므로 `world_api_csl_document`(표준 요금 **$0.30**, `dynamic_query_premium` 기록)로 과금됩니다.
- **목록 장애 시:** 공식 CSL 데이터를 불러올 수 없는 경우 **HTTP 409 (`data_source_unavailable_try_again`)** 를 반환하며 **비용은 $0**(크레딧 미차감)입니다.

**Consolidated Screening List(CSL)** 는 **U.S. International Trade Administration(ITA)** 이 상무부, 국무부, 재무부와 협력하여 관리합니다. **12개의 개별 수출 심사 및 무역 제한 목록**을 하나의 연방 정보 센터로 통합합니다.

CSL에 등재된 당사자와 거래하면 미국 Export Administration Regulations(EAR), International Traffic in Arms Regulations(ITAR) 또는 무역 제재 체제를 위반할 수 있으며, 무거운 민형사상 처벌, 화물 압류, 미국 수출 권한 박탈로 이어질 수 있습니다.

---

## 통합된 12개 연방 목록

Verifik의 CSL API는 12개 공식 목록을 모두 동시에 심사합니다:

| 기관 | 목록 이름 | 약어 | 규제 목적 |
| :--- | :--- | :--- | :--- |
| **DOC (BIS)** | **Entity List** | `EL` | 품목을 대량살상무기나 군사적 최종 용도로 전용할 위험이 있는 당사자. |
| **DOC (BIS)** | **Denied Persons List** | `DPL` | 미국 수출 권한이 거부된 개인과 단체. |
| **DOC (BIS)** | **Unverified List** | `UVL` | BIS가 최종 용도 확인을 완료하지 못한 당사자. |
| **DOC (BIS)** | **Military End User List** | `MEU` | 특별 수출 허가 요건이 적용되는 군사 최종 사용자. |
| **DOS (DDTC)** | **ITAR Debarred** | `DTC` | 방산 물자 및 서비스 수출 참여 자격이 박탈된 단체. |
| **DOS (ISN)** | **Nonproliferation Sanctions** | `ISN` | 화학, 생물학 또는 미사일 비확산 위반으로 제재된 대상. |
| **Treasury (OFAC)** | **Sectoral Sanctions Identifications** | `SSI` | 러시아 경제의 특정 부문(에너지, 국방, 금융)에서 활동하는 대상. |
| **Treasury (OFAC)** | **Foreign Sanctions Evaders** | `FSE` | 시리아와 이란에 대한 제재 회피를 돕는 비미국인. |
| **Treasury (OFAC)** | **Non-SDN CMIC** | `CMIC` | 중국 군산복합체의 방위 및 감시 기술 기업. |
| **Treasury (OFAC)** | **Non-SDN Palestinian Legislative Council** | `PLC` | 하마스 명부로 선출되어 거래가 금지된 팔레스타인 입법의회 의원. |
| **Treasury (OFAC)** | **CAPTA List** | `CAPTA` | 환거래 계좌 제한을 받는 외국 금융기관. |
| **Treasury (OFAC)** | **Non-SDN Menu-Based Sanctions** | `NS-MBS` | Executive Order에 따른 특정 제재 금지 조항. |

---

## API 참조

### 사용 사례

- **글로벌 무역 및 공급망 규정 준수:** 하드웨어, 소프트웨어, 기술의 금지된 수출, 이전, 환적을 방지하세요.
- **계약업체 및 공급업체 스크리닝:** 해외 공급업체와 유통업체가 BIS 또는 ITAR 거래 금지 명령을 받지 않았는지 확인하세요.
- **국제 인수합병:** 인수 대상 기업이 EAR 수출 통제를 위반하지 않았는지 확인하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 예상 결과 |
| :--- | :--- |
| `HUAWEI TECHNOLOGIES` | 등재된 단체(`foundInCSL: true`, 목록: `BIS Entity List`). |
| `ACME LOGISTICS CORP` | 무역 관련 일치 기록 없음(`foundInCSL: false`). |

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/csl
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
