# 파나마 — 정치적 주요 인물(PEP / Ley 23 de 2015 및 SBP 10-2015)

> Ley N° 23 de 2015, Acuerdo SBP N° 10-2015, 국회의원 및 행정부 고위 공직자에 관한 공식 PEP 등록부에서 파나마 시민(Cédula / CCPA)과 전체 이름을 조회합니다. 퇴임 후 2년의 소급 기간이 적용됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/panama-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/politically-exposed-persons`

Ley N° 23 de 2015, Acuerdo SBP N° 10-2015, 국회의원 및 행정부 고위 공직자에 관한 공식 PEP 등록부에서 파나마 시민(Cédula / CCPA)과 전체 이름을 조회합니다. 퇴임 후 2년의 소급 기간이 적용됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | 파나마 Cédula(예: 8-204-1062 또는 8-0204-01062). fullName을 생략하면 필수입니다. |
| `documentNumber` | `string` | Conditional | — | cedula의 별칭. Example: `8-204-1062`. |
| `documentType` | `string` | No | — | 문서 유형: CEDULA(기본값) 또는 CCPA. |
| `fullName` | `string` | Conditional | — | 조회할 개인의 법적 전체 이름. cédula를 생략하면 필수입니다. |
| `includeFormer` | `boolean` | No | `s` | 퇴임 후 법정 2년 기간 내의 전직 PEP(*ex-PEP*)를 포함합니다. 기본값은 true입니다. |

### Example Query

```json
{
  "documentNumber": "8-204-1062",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-204-1062",
    "fullName": "LAURENTINO CORTIZO COHEN",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA"
    ],
    "matches": [
      {
        "fullName": "LAURENTINO CORTIZO COHEN",
        "documentNumber": "8-204-1062",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE PANAMÁ",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Panamá / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Non-PEP)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-712-901",
    "fullName": "MARIA DEL CARMEN RIOS",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing cedula (documentNumber) or fullName."
}
```

자금세탁방지(AML/CFT) 규정 준수를 위해 **Cédula(`documentNumber` 또는 `cedula`)** 나 **법적 전체 이름(`fullName`)** 으로 파나마 시민을 통합된 공식 정치적 주요 인물(PEP) 등록부에서 조회합니다. 근거 규정은 다음과 같습니다:

- **Ley N° 23 de 2015** (*Que adopta medidas para prevenir el blanqueo de capitales, el financiamiento del terrorismo y el financiamiento de la proliferación de armas de destrucción masiva*)
- **Acuerdo SBP N° 10-2015** (Superintendencia de Bancos de Panamá - Prevención de Blanqueo de Capitales)
- 의무적인 **퇴임 후 2년 소급 기간**(공직 종료 후의 *período de carencia*).

---

## API 참조

### 참고

- 파나마 AML 법률의 규제를 받는 금융기관, 변호사, 회계사, 부동산 개발업체, 지정 비금융 사업자(*APNFD*)를 위한 의무 규정 준수 도구.
- `includeFormer=true`이면 최근 2년 이내에 퇴임한 사람이 `isFormerPep: true` 및 `isPep: true`로 반환됩니다.
- 샌드박스 모드의 테스트 cédula에는 `8-204-1062`(행정부 공직자), `8-161-172`(국회의원), `8-712-901`(이상 없음 / PEP 아님)이 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/pa/politically-exposed-persons
```

- 쿼리 매개변수: `cedula`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
