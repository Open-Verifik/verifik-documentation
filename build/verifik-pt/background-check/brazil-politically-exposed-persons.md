# Brasil — Pessoas politicamente expostas (PEP / COAF Resolução 40/2021)

> Consulte números de CPF brasileiros e nomes completos no registro oficial de PEP conforme a Resolução COAF 40/2021 e o Decreto 10.889/2021, com o período de carência obrigatório de 5 anos.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/brazil-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/br/politically-exposed-persons`

Consulte números de CPF brasileiros e nomes completos no registro oficial de PEP conforme a Resolução COAF 40/2021 e o Decreto 10.889/2021, com o período de carência obrigatório de 5 anos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cpf` | `string` | Conditional | — | Número de CPF brasileiro (11 dígitos, no formato 000.000.000-00 ou somente dígitos). Obrigatório se fullName for omitido. Example: `00068093800`. |
| `documentNumber` | `string` | Conditional | — | Alias de cpf. Parâmetro de documento padrão peruano/internacional. |
| `documentType` | `string` | No | — | Tipo de documento: CPF (padrão). |
| `fullName` | `string` | Conditional | — | Nome legal completo da pessoa a ser consultada (ex.: LUIZ INACIO LULA DA SILVA). Obrigatório se cpf / documentNumber for omitido. |
| `includeFormer` | `boolean` | No | `s` | Inclui ex-PEPs (*ex-PEP*) dentro da janela retrospectiva de 5 anos após o término da função, estabelecida pela COAF Resolução 40/2021, Art. 3°. O padrão é true. Defina como false para retornar apenas cargos atualmente ativos. |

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

Consulte números de **CPF** (*Cadastro de Pessoas Físicas*) ou **nomes legais completos** no registro brasileiro consolidado de pessoas politicamente expostas (PEP), para conformidade com **PLD/FT** (*Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo*), conforme:

- **COAF Resolução N° 40/2021** (*Conselho de Controle de Atividades Financeiras*)
- **Decreto N° 10.889/2021** (Sistema Eletrônico de Informações sobre PEP e Agentes Públicos)
- **Período de carência / janela retrospectiva obrigatória de 5 anos** (*período de carência* conforme o Art. 3° da Resolução COAF N° 40/2021) após o término das funções públicas.

---

## Categorias da COAF Resolução N° 40/2021 (I – IX)

Cada registro encontrado é classificado na categoria correspondente da **COAF Resolução N° 40/2021**:

| Categoria | Descrição (COAF Resolução N° 40/2021) |
| :--- | :--- |
| `I` | Presidente e vice-presidente da República, ministros de Estado e lideranças equivalentes do Poder Executivo |
| `II` | Senadores, deputados federais e altos funcionários do Congresso Nacional |
| `III` | Ministros e magistrados dos tribunais superiores (STF, STJ, TST, TSE, STM) |
| `IV` | Procurador-Geral da República (PGR) e altos membros dos Ministérios Públicos federal e estaduais |
| `V` | Presidente e diretores do Banco Central do Brasil (BACEN) e das agências reguladoras federais (CVM, SUSEP, PREVIC, ANATEL, ANVISA etc.) |
| `VI` | Governadores e vice-governadores dos estados e do Distrito Federal, secretários estaduais e deputados estaduais (Assembleias Legislativas) |
| `VII` | Prefeitos, vice-prefeitos, secretários municipais e vereadores |
| `VIII` | Presidentes, CEOs e diretores executivos de empresas estatais e de economia mista (Petrobras, Banco do Brasil, Caixa Econômica Federal, BNDES) |
| `IX` | Presidentes nacionais, tesoureiros e representantes legais de partidos políticos registrados |

---

## Testes no sandbox

Use estes identificadores de teste determinísticos em ambientes sandbox (`isSandbox` ativado):

| CPF / Número do documento | Tipo | Nome completo | Resultado esperado |
| :--- | :--- | :--- | :--- |
| `00068093800` | `CPF` | `LUIZ INACIO LULA DA SILVA` | PEP ativo — Presidente da República Federativa do Brasil (`isPep: true`, categoria `I`) |
| `00033117800` | `CPF` | `FERNANDO HADDAD` | PEP ativo — Ministro da Fazenda (`isPep: true`, categoria `I`) |
| `00076850800` | `CPF` | `MIGUEL MOUBADDA HADDAD` | Ex-PEP (*ex-PEP* dentro do período de carência de 5 anos do COAF: `isPep: true`, `isFormerPep: true` quando `includeFormer=true`; `isPep: false` quando `includeFormer=false`) |
| `10000000009` | `CPF` | `JOAO SILVA OLIVEIRA` | Registro limpo, sem PEP (`isPep: false`, `totalMatches: 0`) |
| `90040401` | `CPF` | — | Retorna uma simulação de `404 NotFound` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/br/politically-exposed-persons
```

- Parâmetros de consulta: `cpf`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
