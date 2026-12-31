# ペルー — 重要な公的地位を有する者（PEP / SBS PLAFT）

> SBS 決議 2660-2015、SBS 決議 4349-2016（Res. SBS 00199-2025 および 02868-2025 により改正）、PLAFT 規則に基づくペルーの公式 PEP 名簿で、ペルーの DNI または CE 番号と氏名を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/peru-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/politically-exposed-persons`

SBS 決議 2660-2015、SBS 決議 4349-2016（Res. SBS 00199-2025 および 02868-2025 により改正）、PLAFT 規則に基づくペルーの公式 PEP 名簿で、ペルーの DNI または CE 番号と氏名を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | ペルーの DNI（8 桁）または CE（英数字 9～12 文字）。fullName を省略する場合は必須です。 Example: `06256217`. |
| `documentType` | `string` | No | — | DNI（デフォルト）または CE。 |
| `fullName` | `string` | Conditional | — | 照合する個人の氏名（例: DINA ERCILIA BOLUARTE ZEGARRA）。documentNumber を省略する場合は必須です。 |
| `includeFormer` | `boolean` | No | `s` | Res. SBS 4349-2016 / 02868-2025 で定められた、退任後 2 年間の遡及期間内にある元 PEP（*ex-PEP*）を含めます。デフォルトは true です。現職のみを返すには false に設定します。 |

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

**PLAFT**（*Prevención del Lavado de Activos y del Financiamiento del Terrorismo*）コンプライアンスのため、ペルーの **DNI**（*Documento Nacional de Identidad*）、**CE**（*Carné de Extranjería*）、または**氏名**を、ペルーの重要な公的地位を有する者（PEP）の統合名簿と照合します。根拠となる規定は次のとおりです。

- **Resolución SBS N° 2660-2015** (*Reglamento de Gestión de Riesgos de Lavado de Activos y del Financiamiento del Terrorismo*)
- **Resolución SBS N° 4349-2016**（**Resolución SBS N° 00199-2025** および **Resolución SBS N° 02868-2025** により改正）。**Anexo Numeral 2** の分類カテゴリ（`a`～`m`）と、必須の**退任後 2 年間の遡及期間**（*ex-PEP*）を含みます。

---

## SBS Anexo Numeral 2 の区分（`a` – `m`）

一致した各レコードは、**SBS 決議 4349-2016 / 02868-2025 Anexo Numeral 2** の該当カテゴリに自動的に分類されます。

| カテゴリ | 説明（SBS Anexo Numeral 2） |
| :--- | :--- |
| `a` | 共和国大統領、副大統領、国会議員（*Congresistas*）、アンデス議会議員 |
| `b` | 大臣、副大臣、事務総長、国の公的機関の最高責任者 |
| `c` | 州知事、副知事、州議会議員、市長（*Alcaldes*）、市議会議員（*Regidores*） |
| `d` | 最高裁判所・高等裁判所の判事、憲法裁判所の裁判官、JNJ、最高検察庁／高等検察庁の検察官 |
| `e` | 憲法上の自治機関（BCRP、SBS、JNE、ONPE、RENIEC、Contraloría、Defensoría）の長と理事 |
| `f` | 軍（*Fuerzas Armadas*）およびペルー国家警察（*PNP*）の将官 |
| `g` | 大使、領事、上級外交代表 |
| `h` | 国営企業（FONAFE、Petroperú、Banco de la Nación）の取締役、ゼネラルマネージャー、上級役員 |
| `i` | 政党の創設者、全国執行委員会（CEN）の委員、法定代理人 |
| `j` | ペルーで活動する国際機関の高官 |
| `k` | 公共行政、予算、財務、物流、出納、国の調達を担当する公職者 |
| `l` | 密接な関係者、協力者、および 2 親等以内の血族／姻族 |
| `m` | 宣誓申告書（*DDJJ / DJI*）の提出義務があるその他の上級公務員・局長 |

---

## サンドボックスでのテスト

サンドボックス環境（`isSandbox` が有効）では、結果が固定された次のテスト用識別子を使用してください。

| 書類番号 | 型 | 氏名 | 期待される結果 |
| :--- | :--- | :--- | :--- |
| `06256217` | `DNI` | `DINA ERCILIA BOLUARTE ZEGARRA` | 現職の PEP（`isPep: true`、区分 `a`、`b`） |
| `10000001` | `DNI` | `GUSTAVO LINO ADRIANZEN OLAYA` | 現職の PEP — 閣僚評議会議長（`isPep: true`、カテゴリ `b`） |
| `10000002` | `DNI` | `EDUARDO SALHUANA CAVIDES` | 現職の PEP — 国会議員（`isPep: true`、カテゴリ `a`） |
| `10000003` | `DNI` | `RAFAEL BERNARDO LOPEZ ALIAGA CAZORLA` | 現職の PEP — リマ市長（`isPep: true`、カテゴリ `c`） |
| `10000004` | `DNI` | `JAVIER AREVALO VELA` | 現職の PEP — 最高裁判所判事（`isPep: true`、区分 `d`） |
| `10000005` | `DNI` | `JULIO EMILIO VELARDE FLORES` | 現職の PEP — 中央準備銀行 BCRP 総裁（`isPep: true`、カテゴリ `e`） |
| `10000006` | `DNI` | `VICTOR JOSE ZANABRIA ANGULO` | 現職の PEP — PNP 総司令官（`isPep: true`、カテゴリ `f`） |
| `10000007` | `DNI` | `ALBERTO OTAROLA PENARANDA` | 元 PEP（SBS の 2 年間の期間内にある *ex-PEP*: `includeFormer=true` の場合は `isPep: true`、`isFormerPep: true`、`includeFormer=false` の場合は `isPep: false`） |
| `10000009` | `DNI` | `JUAN CARLOS QUISPE MAMANI` | PEP に該当しない記録（`isPep: false`、`totalMatches: 0`） |
| `001234567` | `CE` | `MARIA FERNANDA GOMEZ PEREZ` | PEP に該当しない外国人居住者（`isPep: false`、`totalMatches: 0`） |
| `90040401` | `DNI` | — | `404 NotFound` を返す |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/pe/politically-exposed-persons
```

- クエリパラメータ: `documentNumber`、`documentType`、`fullName`、`includeFormer`
