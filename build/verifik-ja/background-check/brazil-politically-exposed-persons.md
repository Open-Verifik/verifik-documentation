# ブラジル — 重要な公的地位を有する者（PEP / COAF Resolução 40/2021）

> COAF 決議 40/2021 と Decreto 10.889/2021 に基づく公式の PEP 登録簿で、ブラジルの CPF 番号と氏名を照合します。必須の 5 年間の遡及期間が適用されます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/brazil-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/br/politically-exposed-persons`

COAF 決議 40/2021 と Decreto 10.889/2021 に基づく公式の PEP 登録簿で、ブラジルの CPF 番号と氏名を照合します。必須の 5 年間の遡及期間が適用されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cpf` | `string` | Conditional | — | ブラジルの CPF 番号（11 桁、000.000.000-00 形式または数字のみ）。fullName を省略する場合は必須です。 Example: `00068093800`. |
| `documentNumber` | `string` | Conditional | — | cpf のエイリアス。ペルー／国際標準の書類パラメータ。 |
| `documentType` | `string` | No | — | 書類の種類: CPF（デフォルト）。 |
| `fullName` | `string` | Conditional | — | 照合する個人の正式な氏名（例: LUIZ INACIO LULA DA SILVA）。cpf / documentNumber を省略する場合は必須です。 |
| `includeFormer` | `boolean` | No | `s` | COAF Resolução 40/2021 Art. 3° で定められた、退任後 5 年間の遡及期間内にある元 PEP（*ex-PEP*）を含めます。デフォルトは true です。現職のみを返すには false に設定します。 |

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

**PLD/FT**（*Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo*）コンプライアンスのため、ブラジルの **CPF**（*Cadastro de Pessoas Físicas*）番号または**正式な氏名**を、ブラジルの重要な公的地位を有する者（PEP）の統合登録簿と照合します。根拠となる規定は次のとおりです。

- **COAF Resolução N° 40/2021** (*Conselho de Controle de Atividades Financeiras*)
- **Decreto N° 10.889/2021** (Sistema Eletrônico de Informações sobre PEP e Agentes Públicos)
- 公職終了後の、必須の **5 年間の猶予期間／遡及期間**（Art. 3° da Resolução COAF N° 40/2021 に基づく *período de carência*）。

---

## COAF Resolução N° 40/2021 の区分（I – IX）

一致した各レコードは、**COAF Resolução N° 40/2021** の該当カテゴリに分類されます。

| カテゴリ | 説明（COAF Resolução N° 40/2021） |
| :--- | :--- |
| `I` | 共和国大統領・副大統領、国務大臣、およびこれに相当する行政府の幹部 |
| `II` | 上院議員、連邦下院議員、国会の高官 |
| `III` | 上級裁判所（STF、STJ、TST、TSE、STM）の判事および上級裁判官 |
| `IV` | 共和国検事総長（PGR）、連邦および州の検察庁の高官 |
| `V` | ブラジル中央銀行（BACEN）および連邦規制機関（CVM、SUSEP、PREVIC、ANATEL、ANVISA など）の総裁・理事 |
| `VI` | 州・連邦直轄区の知事、副知事、州長官、州議会議員（Assembleias Legislativas） |
| `VII` | 市長（*Prefeitos*）、副市長、市の局長、市議会議員（*Vereadores*） |
| `VIII` | 国営企業および官民混合資本企業（Petrobras、Banco do Brasil、Caixa Econômica Federal、BNDES）の社長、CEO、業務執行取締役 |
| `IX` | 登録政党の全国代表、会計責任者、法定代理人 |

---

## サンドボックスでのテスト

サンドボックス環境（`isSandbox` が有効）では、結果が固定された次のテスト用識別子を使用してください。

| CPF／書類番号 | 型 | 氏名 | 期待される結果 |
| :--- | :--- | :--- | :--- |
| `00068093800` | `CPF` | `LUIZ INACIO LULA DA SILVA` | 現職の PEP — ブラジル連邦共和国大統領（`isPep: true`、カテゴリ `I`） |
| `00033117800` | `CPF` | `FERNANDO HADDAD` | 現職の PEP — 財務大臣／*Ministro da Fazenda*（`isPep: true`、カテゴリ `I`） |
| `00076850800` | `CPF` | `MIGUEL MOUBADDA HADDAD` | 元 PEP（COAF の 5 年間の猶予期間内にある *ex-PEP*: `includeFormer=true` の場合は `isPep: true`、`isFormerPep: true`、`includeFormer=false` の場合は `isPep: false`） |
| `10000000009` | `CPF` | `JOAO SILVA OLIVEIRA` | PEP に該当しない記録（`isPep: false`、`totalMatches: 0`） |
| `90040401` | `CPF` | — | `404 NotFound` のシミュレーションを返す |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/br/politically-exposed-persons
```

- クエリパラメータ: `cpf`、`documentNumber`、`documentType`、`fullName`、`includeFormer`
