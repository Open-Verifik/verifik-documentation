# 아르헨티나 — 정치적 주요 인물(PEP / UIF Res. 35/2023)

> UIF 결의 35/2023, Decreto 823/2021 및 국가 공공행정에 따른 공식 PEP 등록부에서 아르헨티나 시민(DNI, CUIT, CUIL)과 전체 이름을 조회합니다. 퇴임 후 2년의 소급 기간이 적용됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/argentina-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/politically-exposed-persons`

UIF 결의 35/2023, Decreto 823/2021 및 국가 공공행정에 따른 공식 PEP 등록부에서 아르헨티나 시민(DNI, CUIT, CUIL)과 전체 이름을 조회합니다. 퇴임 후 2년의 소급 기간이 적용됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 아르헨티나 DNI, CUIT 또는 CUIL(예: 12063372 또는 22195694). fullName을 생략하면 필수입니다. |
| `dni` | `string` | Conditional | — | documentNumber의 별칭. |
| `documentType` | `string` | No | — | 문서 유형: DNI(기본값), CUIT 또는 CUIL. |
| `fullName` | `string` | Conditional | — | 조회할 개인의 법적 전체 이름. 문서 번호를 생략하면 필수입니다. |
| `includeFormer` | `boolean` | No | `s` | 법정 2년 소급 기간 내의 전직 PEP(*ex-PEP*)를 포함합니다. 기본값은 true입니다. |

### Example Query

```json
{
  "documentNumber": "12063372",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12063372",
    "fullName": "JAVIER GERARDO MILEI",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "JAVIER GERARDO MILEI",
        "documentNumber": "12063372",
        "entity": "PRESIDENCIA DE LA NACIÓN ARGENTINA",
        "position": "PRESIDENTE DE LA NACIÓN",
        "category": "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de la República Argentina / Presidencia"
      }
    ],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
    "documentType": "DNI",
    "documentNumber": "35123456",
    "fullName": "MARTIN FEDERICO SANCHEZ",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
  "message": "missing documentNumber (DNI/CUIT) or fullName."
}
```

자금세탁 및 테러자금조달 방지(AML/CFT)를 위해 **DNI, CUIT 또는 CUIL(`documentNumber`)** 이나 **법적 전체 이름(`fullName`)** 으로 아르헨티나 시민을 통합된 공식 정치적 주요 인물(PEP) 등록부에서 조회합니다. 근거 규정은 다음과 같습니다:

- **Resolución UIF N° 35/2023** (*Nómina de Personas Expuestas Políticamente de la Unidad de Información Financiera*)
- **Decreto N° 823/2021** (Régimen de Integridad y Transparencia de la Administración Pública Nacional)
- 의무적인 **퇴임 후 2년 소급 기간**(공직 종료 후의 *período de carencia*).

---

## API 참조

### 참고

- 금융기관, 핀테크, 환전소, 보험사 및 UIF Argentina의 감독을 받는 기관을 위한 규제 스크리닝.
- `includeFormer=true`이면 법정 2년 소급 기간 내의 전직 공직자가 `isFormerPep: true` 및 `isPep: true`로 반환됩니다.
- 샌드박스 모드의 테스트 DNI에는 `12063372`(아르헨티나 대통령), `22195694`(경제부 장관), `35123456`(이상 없음 / PEP 아님)이 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ar/politically-exposed-persons
```

- 쿼리 매개변수: `documentNumber`, `dni`, `documentType`, `fullName`, `includeFormer`
