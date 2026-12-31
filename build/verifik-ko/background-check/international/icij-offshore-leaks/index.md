# ICIJ Offshore Leaks 데이터베이스

> Panama Papers, Pandora Papers, Paradise Papers에서 최종 실소유자, 비밀 역외 페이퍼 컴퍼니, 이사, 신탁을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/icij-offshore-leaks/

### Endpoint

**GET** `https://api.verifik.co/v2/offshore-leaks`

Panama Papers, Pandora Papers, Paradise Papers에서 최종 실소유자, 비밀 역외 페이퍼 컴퍼니, 이사, 신탁을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 개인 이름(임원, 주주, 수익자) 또는 역외 법인명(예: MOSSACK FONSECA). |
| `documentNumber` | `string` | Conditional | — | 납세자 식별 번호 또는 국가 등록 ID. |
| `documentType` | `string` | No | — | 문서 유형(예: NIT, CC, PAS). |

### Example Query

```json
{
  "fullName": "MOSSACK FONSECA"
}
```

### Sample Responses

#### 200 (Offshore Links Detected)

```json
{
  "data": {
    "fullName": "MOSSACK FONSECA & CO.",
    "foundInOffshoreLeaks": true,
    "totalMatches": 1,
    "details": [
      {
        "entityName": "MOSSACK FONSECA & CO. (BVI) LTD.",
        "sourceLeak": "Panama Papers",
        "role": "Intermediary / Corporate Service Provider",
        "jurisdiction": "British Virgin Islands",
        "linkedTo": "Over 14,000 offshore entities registered in Tortola and Panama",
        "serviceProvider": "Mossack Fonseca",
        "status": "Active / Historical records",
        "nodeId": "10000001"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Offshore Records)

```json
{
  "data": {
    "fullName": "BOGOTA LOGISTICS S.A.S.",
    "foundInOffshoreLeaks": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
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

역외 비밀 관할권에 숨겨진 **최종 실소유자(UBO)** 와 불투명한 기업 구조를 밝히는 것은 EU 제5차/제6차 AML 지침, FinCEN Corporate Transparency Act, 국제 조세 투명성 기준(FATCA / CRS)에 따른 규제 요건입니다.

**International Consortium of Investigative Journalists(ICIJ) Offshore Leaks Database**는 주요 탐사 보도를 통해 유출된 **800,000개 이상의 역외 회사, 재단, 신탁, 중개자**를 수록합니다:

- **Panama Papers** (Mossack Fonseca)
- **Pandora Papers**(역외 법인 서비스 제공업체 14곳)
- **Paradise Papers**(Appleby 및 Asiaciti Trust)
- **Offshore Leaks 및 Bahamas Leaks**
- **FinCEN Files**

---

## API 참조

### 사용 사례

- **최종 실소유자(UBO) 파악:** 여러 층의 기업 구조를 추적하여 무기명 주식과 명의상 이사 뒤에 있는 실제 개인 실소유자를 찾아내세요.
- **조세 피난처 및 페이퍼 컴퍼니 노출 확인:** 영국령 버진아일랜드(BVI), 파나마, 바하마, 사모아, 키프로스의 미신고 역외 계좌와 자산을 찾아내세요.
- **강화된 실사(EDD):** 조세 회피 조사와 관련된 정치인, 기업 임원, 거래 상대방을 식별하세요.

---

## 샌드박스 테스트

| 대상자 쿼리 | 예상 결과 |
| :--- | :--- |
| `MOSSACK FONSECA` | 역외 중개자 기록 발견(`foundInOffshoreLeaks: true`, Panama Papers). |
| `BOGOTA LOGISTICS` | 일치 기록 없음(`foundInOffshoreLeaks: false`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/offshore-leaks
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`
