# Brazil — Politically Exposed Persons (PEP / COAF Resolução 40/2021)

> Screen Brazilian CPF numbers and full names against the official PEP registry under COAF Resolution 40/2021 and Decreto 10.889/2021 with mandatory 5-year grace period lookback.
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/brazil-politically-exposed-persons/

Screen Brazilian **CPF** (*Cadastro de Pessoas Físicas*) numbers or **full legal names** against the consolidated Brazilian Politically Exposed Persons (PEP) registry for **PLD/FT** (*Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo*) compliance under:

- **COAF Resolução N° 40/2021** (*Conselho de Controle de Atividades Financeiras*)
- **Decreto N° 10.889/2021** (Sistema Eletrônico de Informações sobre PEP e Agentes Públicos)
- Mandatory **5-year grace period / lookback window** (*período de carência* under Art. 3° da Resolução COAF N° 40/2021) following the cessation of public functions.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/br/politically-exposed-persons
```

### Headers

| Name | Value |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `cpf` | string | Conditional | Brazilian CPF number (11 digits, formatted `000.000.000-00` or raw digits). Required if `fullName` is omitted. |
| `documentNumber` | string | Conditional | Alias for `cpf`. Peruvian/international standard document parameter. |
| `documentType` | string | No | Document type: `CPF` (default). |
| `fullName` | string | Conditional | Full legal name of the individual to screen (e.g., `LUIZ INACIO LULA DA SILVA`). Required if `cpf` / `documentNumber` is omitted. |
| `includeFormer` | boolean | No | Include former PEPs (*ex-PEP*) within the 5-year post-cessation look-back window established by COAF Resolução 40/2021 Art. 3°. Defaults to `true`. Set to `false` to return only currently active roles. |
| `force` | boolean | No | Bypass the recent lookup cache and force a fresh verification. |

---

## COAF Resolução N° 40/2021 Categories (I – IX)

Each matched record is classified into the corresponding **COAF Resolução N° 40/2021** category:

| Category | Description (COAF Resolução N° 40/2021) |
| :--- | :--- |
| `I` | President and Vice-President of the Republic, Ministers of State, and equivalent Executive Branch leadership |
| `II` | Senators, Federal Deputies, and Senior Officials of the National Congress |
| `III` | Ministers and Senior Judges of Superior Courts (STF, STJ, TST, TSE, STM) |
| `IV` | Attorney General of the Republic (PGR) and Senior Officials of the Federal and State Public Ministries |
| `V` | President and Directors of the Central Bank of Brazil (BACEN) and federal regulatory agencies (CVM, SUSEP, PREVIC, ANATEL, ANVISA, etc.) |
| `VI` | State and District Governors, Vice-Governors, State Secretaries, and State Deputies (Assembleias Legislativas) |
| `VII` | Municipal Mayors (*Prefeitos*), Vice-Mayors, Municipal Secretaries, and City Councilors (*Vereadores*) |
| `VIII` | Presidents, CEOs, and Executive Directors of State-Owned and Mixed-Capital Enterprises (Petrobras, Banco do Brasil, Caixa Econômica Federal, BNDES) |
| `IX` | National Presidents, Treasurers, and Legal Representatives of registered Political Parties |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/br/politically-exposed-persons",
  params: {
    cpf: "00068093800",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/br/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
}
params = {
    "cpf": "00068093800",
    "includeFormer": "true"
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/br/politically-exposed-persons?cpf=00068093800&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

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
    "categories": ["I"],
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

---

## Sandbox Probes

Use these deterministic test identifiers in sandbox environments (`isSandbox` enabled):

| CPF / Document Number | Type | Full Name | Expected Result |
| :--- | :--- | :--- | :--- |
| `00068093800` | `CPF` | `LUIZ INACIO LULA DA SILVA` | Active PEP — President of the Federative Republic of Brazil (`isPep: true`, Category `I`) |
| `00033117800` | `CPF` | `FERNANDO HADDAD` | Active PEP — Minister of Finance / *Ministro da Fazenda* (`isPep: true`, Category `I`) |
| `00076850800` | `CPF` | `MIGUEL MOUBADDA HADDAD` | Former PEP (*ex-PEP* within COAF 5-year grace period: `isPep: true`, `isFormerPep: true` when `includeFormer=true`; `isPep: false` when `includeFormer=false`) |
| `10000000009` | `CPF` | `JOAO SILVA OLIVEIRA` | Clean non-PEP record (`isPep: false`, `totalMatches: 0`) |
| `90040401` | `CPF` | — | Returns `404 NotFound` simulation |
