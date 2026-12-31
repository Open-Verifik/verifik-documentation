# 브라질 — 정치적 주요 인물(PEP / COAF Resolução 40/2021)

> COAF 결의 40/2021 및 Decreto 10.889/2021에 따른 공식 PEP 등록부에서 브라질 CPF 번호와 전체 이름을 조회합니다. 의무적인 5년 유예 기간이 소급 적용됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/brazil-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/br/politically-exposed-persons`

COAF 결의 40/2021 및 Decreto 10.889/2021에 따른 공식 PEP 등록부에서 브라질 CPF 번호와 전체 이름을 조회합니다. 의무적인 5년 유예 기간이 소급 적용됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cpf` | `string` | Conditional | — | 브라질 CPF 번호(11자리, 000.000.000-00 형식 또는 숫자만). fullName을 생략하면 필수입니다. Example: `00068093800`. |
| `documentNumber` | `string` | Conditional | — | cpf의 별칭. 페루/국제 표준 문서 매개변수입니다. |
| `documentType` | `string` | No | — | 문서 유형: CPF(기본값). |
| `fullName` | `string` | Conditional | — | 조회할 개인의 법적 전체 이름(예: LUIZ INACIO LULA DA SILVA). cpf / documentNumber를 생략하면 필수입니다. |
| `includeFormer` | `boolean` | No | `s` | COAF Resolução 40/2021 Art. 3°에서 정한 퇴임 후 5년 소급 기간 내의 전직 PEP(*ex-PEP*)를 포함합니다. 기본값은 true입니다. 현재 재직 중인 직책만 반환하려면 false로 설정하세요. |

### Example Query

```json
{
  "cpf": "00068093800",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match Found)

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "00068093800",
    "fullName": "LUIZ INACIO LULA DA SILVA",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "I"
    ],
    "includeFormer": true,
    "matches": [
      {
        "fullName": "LUIZ INACIO LULA DA SILVA",
        "cpfMasked": "***.680.938-**",
        "cpfMiddle": "680938",
        "position": "PRESIDENTE DA REPUBLICA",
        "entity": "PRESIDENCIA DA REPUBLICA",
        "category": "I",
        "categoryLabel": "President and Vice-President of the Republic, Ministers of State, and equivalent Executive Branch leadership",
        "categoryLabelEs": "Presidente y Vicepresidente de la República, Ministros de Estado y cargos equivalentes del Poder Ejecutivo Federal",
        "categoryLabelPt": "Presidente e Vice-Presidente da República, Ministros de Estado e cargos equivalentes do Poder Executivo Federal",
        "roleLevel": "MINISTRO/PRESIDENTE",
        "startDate": "2023-01-01",
        "endDate": null,
        "gracePeriodEnd": null,
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": false,
        "source": "PORTAL DA TRANSPARÊNCIA / CONTROLADORIA-GERAL DA UNIÃO (CGU)",
        "sourceUrl": "https://portaldatransparencia.gov.br/download-de-dados/pep"
      }
    ],
    "regulation": {
      "framework": "COAF Resolução N° 40/2021 / Decreto N° 10.889/2021",
      "lookbackYears": 5,
      "authority": "Conselho de Controle de Atividades Financeiras (COAF) / CGU"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / Non-PEP)

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "10000000009",
    "fullName": "JOAO SILVA OLIVEIRA",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "includeFormer": true,
    "matches": [],
    "regulation": {
      "framework": "COAF Resolução N° 40/2021 / Decreto N° 10.889/2021",
      "lookbackYears": 5,
      "authority": "Conselho de Controle de Atividades Financeiras (COAF) / CGU"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "missing cpf or fullName\n.At least one of cpf (or documentNumber) or fullName is required"
}
```

**PLD/FT**(*Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo*) 규정 준수를 위해 브라질 **CPF**(*Cadastro de Pessoas Físicas*) 번호 또는 **법적 전체 이름**을 브라질 통합 정치적 주요 인물(PEP) 등록부에서 조회합니다. 근거 규정은 다음과 같습니다:

- **COAF Resolução N° 40/2021** (*Conselho de Controle de Atividades Financeiras*)
- **Decreto N° 10.889/2021** (Sistema Eletrônico de Informações sobre PEP e Agentes Públicos)
- 공직 종료 후 의무적인 **5년 유예 기간 / 소급 기간**(Art. 3° da Resolução COAF N° 40/2021에 따른 *período de carência*).

---

## COAF Resolução N° 40/2021 범주(I – IX)

일치하는 각 기록은 **COAF Resolução N° 40/2021**의 해당 범주로 분류됩니다:

| 범주 | 설명(COAF Resolução N° 40/2021) |
| :--- | :--- |
| `I` | 공화국 대통령 및 부통령, 국무장관 및 이에 준하는 행정부 지도부 |
| `II` | 상원의원, 연방 하원의원 및 국회 고위 공직자 |
| `III` | 상급 법원(STF, STJ, TST, TSE, STM)의 대법관 및 고위 판사 |
| `IV` | 공화국 검찰총장(PGR) 및 연방·주 검찰의 고위 공직자 |
| `V` | 브라질 중앙은행(BACEN) 및 연방 규제 기관(CVM, SUSEP, PREVIC, ANATEL, ANVISA 등)의 총재, 기관장 및 이사 |
| `VI` | 주 및 연방구 주지사, 부지사, 주 장관 및 주의회 의원(Assembleias Legislativas) |
| `VII` | 시장(*Prefeitos*), 부시장, 시 국장 및 시의원(*Vereadores*) |
| `VIII` | 국영기업 및 혼합자본기업(Petrobras, Banco do Brasil, Caixa Econômica Federal, BNDES)의 사장, CEO 및 상임이사 |
| `IX` | 등록된 정당의 전국 대표, 재무 책임자 및 법적 대표자 |

---

## 샌드박스 테스트

샌드박스 환경(`isSandbox` 활성화)에서 다음 결정론적 테스트 식별자를 사용하세요:

| CPF / 문서 번호 | 유형 | 전체 이름 | 예상 결과 |
| :--- | :--- | :--- | :--- |
| `00068093800` | `CPF` | `LUIZ INACIO LULA DA SILVA` | 현직 PEP — 브라질 연방공화국 대통령(`isPep: true`, 범주 `I`) |
| `00033117800` | `CPF` | `FERNANDO HADDAD` | 현직 PEP — 재무부 장관 / *Ministro da Fazenda*(`isPep: true`, 범주 `I`) |
| `00076850800` | `CPF` | `MIGUEL MOUBADDA HADDAD` | 전직 PEP(COAF 5년 유예 기간 내의 *ex-PEP*: `includeFormer=true`이면 `isPep: true`, `isFormerPep: true`, `includeFormer=false`이면 `isPep: false`) |
| `10000000009` | `CPF` | `JOAO SILVA OLIVEIRA` | PEP가 아닌 정상 기록(`isPep: false`, `totalMatches: 0`) |
| `90040401` | `CPF` | — | `404 NotFound` 시뮬레이션 반환 |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/br/politically-exposed-persons
```

- 쿼리 매개변수: `cpf`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
