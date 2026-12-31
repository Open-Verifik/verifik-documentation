# 콜롬비아 — PACO 반부패 관측소

> 콜롬비아 공식 반부패 포털을 통해 통합 청렴 기록, SIRI 징계, 재정 책임, SECOP 공공 계약 제재를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia-paco-anticorruption/

### Endpoint

**GET** `https://api.verifik.co/v2/co/paco`

*별칭 경로:* GET https://api.verifik.co/v2/co/anticorruption

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 문서 번호 또는 납세자 번호(NIT 또는 CC, 공백이나 하이픈 제외). 예: 900123456 또는 75086330. |
| `documentType` | `string` | No | — | 문서 유형: CC(기본값), CE, NIT, TI, PAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "900123456"
}
```

### Sample Responses

#### 200 (Sanctions / Penalties Detected)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "contractorName": "CONSTRUCTORA NACIONAL S.A.S.",
    "hasSanctions": true,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 1,
      "secopPenaltyCount": 1,
      "totalSanctions": 2
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 4,
        "totalValue": 1250000000
      },
      "secopII": {
        "count": 8,
        "totalValue": 3480000000
      },
      "colombiaCompraEficiente": {
        "count": 1,
        "totalValue": 150000000
      }
    },
    "sanctions": [
      {
        "type": "FISCAL",
        "entity": "CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sanctionDate": "2024-03-12",
        "description": "Fallo con responsabilidad fiscal por ejecución irregular de obra pública",
        "amount": 185000000,
        "status": "VIGENTE"
      },
      {
        "type": "PENALIDAD_SECOP",
        "entity": "ALCALDÍA MAYOR DE BOGOTÁ",
        "sanctionDate": "2025-01-20",
        "description": "Declaratoria de incumplimiento contractual con cobro de cláusula penal pecuniaria",
        "amount": 75000000,
        "status": "EN_FIRME"
      }
    ],
    "reportPdfUrl": "https://api.verifik.co/storage/reports/paco-900123456-cert.pdf"
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Compliance Record)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "contractorName": "MARIA FERNANDA ROJAS",
    "hasSanctions": false,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 0,
      "secopPenaltyCount": 0,
      "totalSanctions": 0
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 0,
        "totalValue": 0
      },
      "secopII": {
        "count": 2,
        "totalValue": 45000000
      },
      "colombiaCompraEficiente": {
        "count": 0,
        "totalValue": 0
      }
    },
    "sanctions": [],
    "reportPdfUrl": null
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

**Portal Anticorrupción de Colombia(PACO)**는 **Secretaría de Transparencia de la Presidencia de la República**가 운영하는 국가 투명성 관측 기관이자 청렴 정보 센터입니다.

PACO는 콜롬비아 주요 감독 기관의 데이터를 통합하고 교차 대조합니다:
1. **SIRI(Sistema de Información de Registro de Inhabilidades y Sanciones)**: 관할 징계 기관이 등록한 자격 박탈 및 징계 처분.
2. **Boletín de Responsables Fiscales**: Contraloría General de la República가 내린 미해결 재정 책임 결정.
3. **SECOP I, SECOP II 및 Tienda Virtual**: 행정 계약 위반 벌금, 계약 해지 선언, 조달 참여 자격 박탈(*inhabilidades para contratar con el Estado*).
4. **과거 공공 계약 이력**: 시, 주, 국가 공공기관에서 이행된 계약의 건수와 총 계약 금액.

---

## API 참조

### 사용 사례

- **제3자 및 공급업체 실사:** 계약 체결 전에 잠재 공급업체와 계약업체를 정부 전체의 참여 제한 명단과 대조하세요.
- **인수합병 및 합작 투자:** 콜롬비아 내 대상 기업과 경영진에 대한 법적 준수 감사를 수행하세요.
- **공공 조달 규정 준수:** Ley 80 de 1993 및 Ley 1474 de 2011(반부패법)에 따라 법적으로 무효인 공공 계약을 체결하지 않도록 계약 체결 능력(*habilidad contractual*)을 확인하세요.

---

## 샌드박스 테스트

샌드박스 환경에서 다음 프로필로 결정론적 동작을 테스트하세요:

| 문서 번호 | 유형 | 예상 동작 |
| :--- | :--- | :--- |
| `900123456` | `NIT` | 재정 책임 1건과 SECOP 제재 기록 1건이 있는 법인 계약업체 프로필(`hasSanctions: true`). |
| `75086330` | `CC` | 유효한 SIRI 징계가 있는 개인 계약자 프로필. |
| `12345678` | `CC` | 제재 없는 청렴 기록(`hasSanctions: false`, `totalSanctions: 0`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/paco
```

- 쿼리 매개변수: `documentNumber`, `documentType`
