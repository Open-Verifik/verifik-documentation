# 巴西 — 政治公众人物（PEP / COAF Resolução 40/2021）

> 依据 COAF 第 40/2021 号决议和 Decreto 10.889/2021，将巴西 CPF 号码和全名与官方 PEP 登记进行比对，并适用强制性的 5 年回溯宽限期。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/brazil-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/br/politically-exposed-persons`

依据 COAF 第 40/2021 号决议和 Decreto 10.889/2021，将巴西 CPF 号码和全名与官方 PEP 登记进行比对，并适用强制性的 5 年回溯宽限期。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cpf` | `string` | Conditional | — | 巴西 CPF 号码（11 位数字，格式为 000.000.000-00 或纯数字）。省略 fullName 时必填。 Example: `00068093800`. |
| `documentNumber` | `string` | Conditional | — | cpf 的别名。秘鲁/国际标准证件参数。 |
| `documentType` | `string` | No | — | 证件类型：CPF（默认）。 |
| `fullName` | `string` | Conditional | — | 待筛查个人的法定全名（例如 LUIZ INACIO LULA DA SILVA）。省略 cpf / documentNumber 时必填。 |
| `includeFormer` | `boolean` | No | `s` | 包含 COAF Resolução 40/2021 Art. 3° 规定的离任后 5 年回溯期内的前 PEP（*ex-PEP*）。默认为 true。设为 false 则仅返回当前在任的职务。 |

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

为满足 **PLD/FT**（*Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo*）合规要求，将巴西 **CPF**（*Cadastro de Pessoas Físicas*）号码或**法定全名**与整合后的巴西政治公众人物（PEP）登记进行比对，依据如下：

- **COAF Resolução N° 40/2021** (*Conselho de Controle de Atividades Financeiras*)
- **Decreto N° 10.889/2021** (Sistema Eletrônico de Informações sobre PEP e Agentes Públicos)
- 停止公职后强制性的 **5 年宽限期/回溯期**（Art. 3° da Resolução COAF N° 40/2021 规定的 *período de carência*）。

---

## COAF Resolução N° 40/2021 类别（I – IX）

每条匹配记录都会归入 **COAF Resolução N° 40/2021** 的相应类别：

| 类别 | 说明（COAF Resolução N° 40/2021） |
| :--- | :--- |
| `I` | 共和国总统和副总统、国务部长及同等级别的行政部门领导 |
| `II` | 参议员、联邦众议员和国会高级官员 |
| `III` | 高等法院（STF、STJ、TST、TSE、STM）的大法官和高级法官 |
| `IV` | 共和国总检察长（PGR）以及联邦和州检察机关的高级官员 |
| `V` | 巴西中央银行（BACEN）及联邦监管机构（CVM、SUSEP、PREVIC、ANATEL、ANVISA 等）的行长/主席和董事 |
| `VI` | 各州和联邦区的州长、副州长、州政府厅长以及州议员（Assembleias Legislativas） |
| `VII` | 市长（*Prefeitos*）、副市长、市政局长和市议员（*Vereadores*） |
| `VIII` | 国有企业和混合所有制企业（Petrobras、Banco do Brasil、Caixa Econômica Federal、BNDES）的总裁、首席执行官和执行董事 |
| `IX` | 已登记政党的全国主席、司库和法定代表人 |

---

## 沙盒测试

在沙盒环境（已启用 `isSandbox`）中使用以下结果固定的测试标识：

| CPF / 证件号码 | 类型 | 全名 | 预期结果 |
| :--- | :--- | :--- | :--- |
| `00068093800` | `CPF` | `LUIZ INACIO LULA DA SILVA` | 现任 PEP — 巴西联邦共和国总统（`isPep: true`，类别 `I`） |
| `00033117800` | `CPF` | `FERNANDO HADDAD` | 现任 PEP — 财政部长 / *Ministro da Fazenda*（`isPep: true`，类别 `I`） |
| `00076850800` | `CPF` | `MIGUEL MOUBADDA HADDAD` | 前 PEP（处于 COAF 5 年宽限期内的 *ex-PEP*：`includeFormer=true` 时为 `isPep: true`、`isFormerPep: true`；`includeFormer=false` 时为 `isPep: false`） |
| `10000000009` | `CPF` | `JOAO SILVA OLIVEIRA` | 非 PEP 的无匹配记录（`isPep: false`、`totalMatches: 0`） |
| `90040401` | `CPF` | — | 返回 `404 NotFound` 模拟结果 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/br/politically-exposed-persons
```

- 查询参数：`cpf`、`documentNumber`、`documentType`、`fullName`、`includeFormer`
