# 페루 — 정치적 주요 인물(PEP / SBS PLAFT)

> SBS 결의 2660-2015, SBS 결의 4349-2016(Res. SBS 00199-2025 및 02868-2025로 개정) 및 PLAFT 규정에 따른 페루 공식 PEP 명부에서 페루 DNI 또는 CE 번호와 전체 이름을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/peru-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/politically-exposed-persons`

SBS 결의 2660-2015, SBS 결의 4349-2016(Res. SBS 00199-2025 및 02868-2025로 개정) 및 PLAFT 규정에 따른 페루 공식 PEP 명부에서 페루 DNI 또는 CE 번호와 전체 이름을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 페루 DNI(8자리) 또는 CE(영숫자 9~12자). fullName을 생략하면 필수입니다. Example: `06256217`. |
| `documentType` | `string` | No | — | DNI(기본값) 또는 CE. |
| `fullName` | `string` | Conditional | — | 조회할 개인의 전체 이름(예: DINA ERCILIA BOLUARTE ZEGARRA). documentNumber를 생략하면 필수입니다. |
| `includeFormer` | `boolean` | No | `s` | Res. SBS 4349-2016 / 02868-2025에서 정한 퇴임 후 2년 소급 기간 내의 전직 PEP(*ex-PEP*)를 포함합니다. 기본값은 true입니다. 현재 재직 중인 직책만 반환하려면 false로 설정하세요. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "06256217",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match Found)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "06256217",
    "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": true,
    "totalMatches": 2,
    "categories": [
      "a",
      "b"
    ],
    "includeFormer": true,
    "matches": [
      {
        "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
        "documentType": "DNI",
        "documentNumber": "06256217",
        "position": "PRESIDENTA DE LA REPÚBLICA DEL PERÚ",
        "entity": "DESPACHO PRESIDENCIAL",
        "category": "a",
        "categoryLabel": "President of the Republic, Vice Presidents, Members of Congress, and Parliamentarians",
        "categoryLabelEs": "Presidente de la República, Vicepresidentes, Congresistas y Parlamentarios",
        "department": "LIMA",
        "startDate": "2022-12-07",
        "endDate": null,
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": false,
        "source": "PORTAL DEL ESTADO PERUANO / CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sourceUrl": "https://www.gob.pe/presidencia",
        "fiscalYear": "2025",
        "declarationOpportunity": "AL INICIO"
      }
    ],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / Non-PEP)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000009",
    "fullName": "JUAN CARLOS QUISPE MAMANI",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "includeFormer": true,
    "matches": [],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber or fullName\n.At least one of documentNumber or fullName is required"
}
```

**PLAFT**(*Prevención del Lavado de Activos y del Financiamiento del Terrorismo*) 규정 준수를 위해 페루 **DNI**(*Documento Nacional de Identidad*), **CE**(*Carné de Extranjería*) 또는 **전체 이름**을 페루 통합 정치적 주요 인물(PEP) 명부에서 조회합니다. 근거 규정은 다음과 같습니다:

- **Resolución SBS N° 2660-2015** (*Reglamento de Gestión de Riesgos de Lavado de Activos y del Financiamiento del Terrorismo*)
- **Resolución SBS N° 4349-2016**(**Resolución SBS N° 00199-2025** 및 **Resolución SBS N° 02868-2025**로 개정). **Anexo Numeral 2** 분류 범주(`a`~`m`)와 의무적인 **퇴임 후 2년 소급 기간**(*ex-PEP*)을 포함합니다.

---

## SBS Anexo Numeral 2 범주(`a` – `m`)

일치하는 각 기록은 **SBS 결의 4349-2016 / 02868-2025 Anexo Numeral 2**의 해당 범주로 자동 분류됩니다:

| 범주 | 설명(SBS Anexo Numeral 2) |
| :--- | :--- |
| `a` | 공화국 대통령, 부통령, 국회의원(*Congresistas*) 및 안데스 의회 의원 |
| `b` | 장관, 차관, 사무총장 및 국가 공공기관의 최고 책임자 |
| `c` | 지역 주지사, 부지사, 지역 의원, 시장(*Alcaldes*) 및 시의원(*Regidores*) |
| `d` | 대법원 및 고등법원 판사, 헌법재판소 재판관, JNJ, 대검찰청/고등검찰청 검사 |
| `e` | 헌법상 자율 기관(BCRP, SBS, JNE, ONPE, RENIEC, Contraloría, Defensoría)의 기관장 및 이사 |
| `f` | 군(*Fuerzas Armadas*) 및 페루 국가경찰(*PNP*)의 장성급 장교 |
| `g` | 대사, 영사 및 고위 외교 대표 |
| `h` | 국영기업(FONAFE, Petroperú, Banco de la Nación)의 이사, 총괄 관리자 및 고위 임원 |
| `i` | 정당의 창립자, 전국집행위원회(CEN) 위원 및 법적 대표자 |
| `j` | 페루에서 활동하는 국제기구의 고위 관계자 |
| `k` | 공공행정, 예산, 재무, 물류, 재정 출납, 국가 조달을 담당하는 공직자 |
| `l` | 밀접한 관계자, 협력자 및 2촌 이내의 혈족 / 인척 |
| `m` | 선서 신고서(*DDJJ / DJI*) 제출 의무가 있는 기타 고위 공직자 및 책임자 |

---

## 샌드박스 테스트

샌드박스 환경(`isSandbox` 활성화)에서 다음 결정론적 테스트 식별자를 사용하세요:

| 문서 번호 | 유형 | 전체 이름 | 예상 결과 |
| :--- | :--- | :--- | :--- |
| `06256217` | `DNI` | `DINA ERCILIA BOLUARTE ZEGARRA` | 현직 PEP(`isPep: true`, 범주 `a`, `b`) |
| `10000001` | `DNI` | `GUSTAVO LINO ADRIANZEN OLAYA` | 현직 PEP — 국무총리(`isPep: true`, 범주 `b`) |
| `10000002` | `DNI` | `EDUARDO SALHUANA CAVIDES` | 현직 PEP — 국회의원(`isPep: true`, 범주 `a`) |
| `10000003` | `DNI` | `RAFAEL BERNARDO LOPEZ ALIAGA CAZORLA` | 현직 PEP — 리마 시장(`isPep: true`, 범주 `c`) |
| `10000004` | `DNI` | `JAVIER AREVALO VELA` | 현직 PEP — 대법관(`isPep: true`, 범주 `d`) |
| `10000005` | `DNI` | `JULIO EMILIO VELARDE FLORES` | 현직 PEP — 중앙준비은행 BCRP 총재(`isPep: true`, 범주 `e`) |
| `10000006` | `DNI` | `VICTOR JOSE ZANABRIA ANGULO` | 현직 PEP — PNP 총사령관(`isPep: true`, 범주 `f`) |
| `10000007` | `DNI` | `ALBERTO OTAROLA PENARANDA` | 전직 PEP(SBS 2년 기간 내의 *ex-PEP*: `includeFormer=true`이면 `isPep: true`, `isFormerPep: true`, `includeFormer=false`이면 `isPep: false`) |
| `10000009` | `DNI` | `JUAN CARLOS QUISPE MAMANI` | PEP가 아닌 정상 기록(`isPep: false`, `totalMatches: 0`) |
| `001234567` | `CE` | `MARIA FERNANDA GOMEZ PEREZ` | PEP가 아닌 외국인 거주자(`isPep: false`, `totalMatches: 0`) |
| `90040401` | `DNI` | — | `404 NotFound` 반환 |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/pe/politically-exposed-persons
```

- 쿼리 매개변수: `documentNumber`, `documentType`, `fullName`, `includeFormer`
