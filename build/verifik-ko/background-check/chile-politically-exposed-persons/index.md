# 칠레 — 정치적 주요 인물(PEP / Ley 19.913 및 UAF)

> Ley N° 19.913, Circular UAF N° 49/2012 및 고위 공직자 등록부에 따른 공식 PEP 등록부에서 칠레 시민(RUT)과 전체 이름을 조회합니다. 퇴임 후 2년의 소급 기간이 적용됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/chile-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/politically-exposed-persons`

Ley N° 19.913, Circular UAF N° 49/2012 및 고위 공직자 등록부에 따른 공식 PEP 등록부에서 칠레 시민(RUT)과 전체 이름을 조회합니다. 퇴임 후 2년의 소급 기간이 적용됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | 칠레 RUT 번호(예: 16152235-6 또는 7012456-8). fullName을 생략하면 필수입니다. |
| `documentNumber` | `string` | Conditional | — | rut의 별칭. Example: `16152235-6`. |
| `documentType` | `string` | No | — | 문서 유형: RUT(기본값). |
| `fullName` | `string` | Conditional | — | 조회할 사람의 법적 전체 이름. RUT를 생략하면 필수입니다. |
| `includeFormer` | `boolean` | No | `s` | 법정 2년 소급 기간 내의 전직 PEP(*ex-PEP*)를 포함합니다. 기본값은 true입니다. |

### Example Query

```json
{
  "documentNumber": "16152235-6",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "RUT",
    "documentNumber": "16152235-6",
    "fullName": "GABRIEL BORIC FONT",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "GABRIEL BORIC FONT",
        "documentNumber": "16152235-6",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE CHILE",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Chile / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
    "documentType": "RUT",
    "documentNumber": "18945612-3",
    "fullName": "CAMILA ANDREA SILVA SOTO",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
  "message": "missing rut (documentNumber) or fullName."
}
```

자금세탁 및 테러자금조달 방지(AML/CFT)를 위해 **RUT(`documentNumber` 또는 `rut`)** 나 **법적 전체 이름(`fullName`)** 으로 칠레 시민을 통합된 공식 정치적 주요 인물(PEP) 등록부에서 조회합니다. 근거 규정은 다음과 같습니다:

- **Ley N° 19.913** (*Crea la Unidad de Análisis Financiero y modifica diversas disposiciones en materia de lavado y blanqueo de activos*)
- **Circular UAF N° 49/2012** (Instrucciones sobre Personas Expuestas Políticamente)
- 의무적인 **퇴임 후 2년 소급 기간**(공직 퇴임 후의 *período de carencia*).

---

## API 참조

### 참고

- 금융기관, 핀테크, 증권 중개사 및 UAF Chile의 규제를 받는 보고 의무 기관을 위한 규제 스크리닝.
- `includeFormer=true`이면 최근 2년 이내에 퇴임한 전직 공직자가 `isFormerPep: true` 및 `isPep: true`로 반환됩니다.
- 샌드박스 모드의 테스트 RUT에는 `16152235-6`(대통령), `7012456-8`(재무부 장관), `18945612-3`(이상 없음 / PEP 아님)이 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/cl/politically-exposed-persons
```

- 쿼리 매개변수: `rut`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
