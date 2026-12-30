# 콜롬비아 — Junta Central de Contadores(JCC) 징계 제재

> 공식 JCC 등록부를 통해 콜롬비아 공인회계사와 감사법인의 징계, 정지, 면허 취소 여부를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia-jcc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/jcc`

*별칭 경로:* GET https://api.verifik.co/v2/co/jcc/sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 조회할 문서 번호(5~15자리, 점이나 하이픈 제외). 예: 14322443 또는 900123456. |
| `documentType` | `string` | No | — | 문서 유형: CC(기본값), CE 또는 NIT. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "14322443"
}
```

### Sample Responses

#### 200 (Sanctions Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "14322443",
    "fullName": "CARLOS ARTURO VALENCIA",
    "hasSanctions": true,
    "totalSanctions": 1,
    "sanctions": [
      {
        "sanctionType": "SUSPENSIÓN",
        "accountantName": "CARLOS ARTURO VALENCIA",
        "documentNumber": "14322443",
        "legalProcess": "2023-511",
        "resolution": "T-018-2026",
        "resolutionDate": "2026-03-26",
        "effectiveDate": "2026-09-30",
        "startDate": "2026-10-01",
        "months": 3,
        "endDate": "2027-01-01",
        "registrationDate": "2026-10-01"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Sanctions)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "fullName": null,
    "hasSanctions": false,
    "totalSanctions": 0,
    "sanctions": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

**Junta Central de Contadores(JCC)**는 Ley 43 de 1990 및 Decreto 1955 de 2010에 따른 콜롬비아 회계 전문직의 공식 징계 심판소이자 규제 기관입니다.

Verifik은 공식 등록부와 직접 연동하여 개인 공인회계사(*Contador Público*) 또는 회계법인(*Sociedad de Contadores Públicos*)에 현재 또는 과거의 징계, 정지, 전문직 등록증(*Tarjeta Profesional*) 취소 이력이 있는지 확인합니다.

---

## API 참조

### 사용 사례

- **공급업체 및 감사인 온보딩:** 외부 감사팀, 법정 감사인(*Revisores Fiscales*), 회계 자문가가 결격 사유 없는 전문 자격을 유지하는지 확인하세요.
- **기업 규정 준수 및 SOX:** 서명 회계사가 콜롬비아 법에 따라 재무제표를 인증할 법적 권한이 있는지 확인하여 재무 보고 위험을 줄이세요.
- **조달 및 입찰:** 공공 및 민간 입찰을 위해 컨설팅 또는 회계법인과 계약할 때 법적 요건을 준수하세요.

---

## 샌드박스 테스트

샌드박스 환경에서 다음 결정론적 테스트 식별자를 사용하세요:

| 문서 번호 | 유형 | 예상 결과 |
| :--- | :--- | :--- |
| `14322443` | `CC` | 제재 대상 회계사 프로필(`hasSanctions: true`, 유효한 정지 결의 `T-018-2026`). |
| `75086330` | `CC` | 제재 대상 회계사 프로필(`hasSanctions: true`, 3개월 정지). |
| `12345678` | `CC` | 제재 없는 기록(`hasSanctions: false`, `totalSanctions: 0`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/jcc
```

- 쿼리 매개변수: `documentNumber`, `documentType`
