# U.S. Consolidated Screening List (CSL)

> Consulte pessoas e empresas em 12 listas federais dos EUA de controle de exportação e partes restritas, mantidas pelos Departamentos de Comércio, de Estado e do Tesouro.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/us-consolidated-screening-list/

### Endpoint

**GET** `https://api.verifik.co/v2/csl`

Consulte pessoas e empresas em 12 listas federais dos EUA de controle de exportação e partes restritas, mantidas pelos Departamentos de Comércio, de Estado e do Tesouro.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo da empresa ou da pessoa (ex.: HUAWEI TECHNOLOGIES). |
| `documentNumber` | `string` | Conditional | — | Identificação fiscal, número de registro nacional ou número do passaporte. |
| `documentType` | `string` | No | — | Tipo de documento (ex.: NIT, PAS, EIN). |

### Example Query

```json
{
  "fullName": "HUAWEI TECHNOLOGIES"
}
```

### Sample Responses

#### 200 (Target Found on CSL)

```json
{
  "data": {
    "fullName": "HUAWEI TECHNOLOGIES CO., LTD.",
    "foundInCSL": true,
    "totalMatches": 1,
    "details": {
      "sourceList": "BIS Entity List (EL)",
      "entityId": "CSL-83921",
      "name": "Huawei Technologies Co., Ltd.",
      "type": "Entity",
      "programs": [
        "EAR Part 744 Supp. 4"
      ],
      "federalRegisterNotice": "84 FR 22961",
      "standardOrder": "For all items subject to the EAR, see license requirement specifics in 744.11.",
      "addresses": [
        {
          "address": "Bantian, Longgang District",
          "city": "Shenzhen",
          "country": "China"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not on CSL)

```json
{
  "data": {
    "fullName": "ACME LOGISTICS CORP",
    "foundInCSL": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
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

> **INFO: Preços e Faturamento**
- **Consulta por nome (`fullName` informado):** Cobrada como `world_api_csl` (**$0.10 USD** tarifa padrão), mesmo se parâmetros de documento também forem enviados.
- **Consulta por documento (`documentType` + `documentNumber` sem `fullName`):** A Verifik resolve o nome oficial primeiro e depois consulta a lista CSL — cobrada como `world_api_csl_document` (**$0.30 USD** tarifa padrão, registrada como `dynamic_query_premium`).
- **Indisponibilidade da lista:** Se a lista oficial CSL não puder ser carregada, a API retorna **HTTP 409 (`data_source_unavailable_try_again`)** com **custo $0** (sem cobrança de créditos).

A **Consolidated Screening List (CSL)** é mantida pela **U.S. International Trade Administration (ITA)** em colaboração com os Departamentos de Comércio, de Estado e do Tesouro. Ela consolida **12 listas distintas de controle de exportação e restrição comercial** em uma única base federal.

Fazer negócios com partes incluídas na CSL pode violar as Export Administration Regulations (EAR), as International Traffic in Arms Regulations (ITAR) ou os regimes de sanções comerciais dos EUA, resultando em graves penalidades civis e criminais, apreensão de remessas e perda dos privilégios de exportação dos EUA.

---

## As 12 listas federais consolidadas

A API CSL da Verifik consulta as 12 listas oficiais simultaneamente:

| Órgão | Nome da lista | Sigla | Finalidade regulatória |
| :--- | :--- | :--- | :--- |
| **DOC (BIS)** | **Entity List** | `EL` | Partes que apresentam risco de desvio de itens para armas de destruição em massa ou uso final militar. |
| **DOC (BIS)** | **Denied Persons List** | `DPL` | Pessoas e entidades com privilégios de exportação dos EUA negados. |
| **DOC (BIS)** | **Unverified List** | `UVL` | Partes cujo uso final o BIS não conseguiu verificar. |
| **DOC (BIS)** | **Military End User List** | `MEU` | Usuários finais militares sujeitos a exigências especiais de licença de exportação. |
| **DOS (DDTC)** | **ITAR Debarred** | `DTC` | Entidades impedidas de participar de exportações de artigos e serviços de defesa. |
| **DOS (ISN)** | **Nonproliferation Sanctions** | `ISN` | Sancionadas por violações das normas de não proliferação química, biológica ou de mísseis. |
| **Treasury (OFAC)** | **Sectoral Sanctions Identifications** | `SSI` | Alvos que atuam em setores específicos da economia russa (energia, defesa, finanças). |
| **Treasury (OFAC)** | **Foreign Sanctions Evaders** | `FSE` | Pessoas de fora dos EUA que facilitam a evasão de sanções contra a Síria e o Irã. |
| **Treasury (OFAC)** | **Non-SDN CMIC** | `CMIC` | Empresas de defesa e tecnologia de vigilância do complexo militar-industrial chinês. |
| **Treasury (OFAC)** | **Non-SDN Palestinian Legislative Council** | `PLC` | Membros do Conselho Legislativo Palestino eleitos pela chapa do Hamas e sujeitos a restrições. |
| **Treasury (OFAC)** | **CAPTA List** | `CAPTA` | Instituições financeiras estrangeiras sujeitas a restrições de contas correspondentes. |
| **Treasury (OFAC)** | **Non-SDN Menu-Based Sanctions** | `NS-MBS` | Proibições de sanções específicas regidas por Executive Orders. |

---

## Referência da API

### Casos de uso

- **Conformidade no comércio global e na cadeia de suprimentos:** evite exportações, transferências e transbordos proibidos de hardware, software e tecnologia.
- **Triagem de prestadores e fornecedores:** garanta que fornecedores e distribuidores internacionais estejam livres de ordens de impedimento do BIS ou ITAR.
- **M&A internacional:** verifique se as entidades-alvo da aquisição não cometeram violações de controle de exportação do EAR.

---

## Testes no sandbox

| Consulta da pessoa | Resultado esperado |
| :--- | :--- |
| `HUAWEI TECHNOLOGIES` | Entidade listada (`foundInCSL: true`, lista: `BIS Entity List`). |
| `ACME LOGISTICS CORP` | Registro comercial limpo (`foundInCSL: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/csl
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
