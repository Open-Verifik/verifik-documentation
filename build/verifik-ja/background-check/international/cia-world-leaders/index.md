# CIA World Leaders — 国家元首と閣僚

> 重要な公的地位を有する者（PEP）に関するコンプライアンスのため、公式の Chiefs of State ディレクトリで、世界各国の国家元首、閣僚、中央銀行総裁を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/cia-world-leaders/

### Endpoint

**GET** `https://api.verifik.co/v2/cia-world-leaders`

重要な公的地位を有する者（PEP）に関するコンプライアンスのため、公式の Chiefs of State ディレクトリで、世界各国の国家元首、閣僚、中央銀行総裁を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する人物の氏名（例: GUSTAVO PETRO）。 |
| `documentNumber` | `string` | Conditional | — | 書類番号。documentType と一緒に指定すると、Verifik が照合の前に国民の氏名を取得します。 |
| `documentType` | `string` | No | — | 書類の種類（例: CC、PAS）。 |
| `country` | `string` | No | — | 国名または ISO-2 コードで絞り込みます（例: Colombia、CO）。 |

### Example Query

```json
{
  "fullName": "GUSTAVO PETRO",
  "country": "Colombia"
}
```

### Sample Responses

#### 200 (PEP Detected)

```json
{
  "data": {
    "fullName": "GUSTAVO FRANCISCO PETRO URREGO",
    "firstName": "GUSTAVO FRANCISCO",
    "lastName": "PETRO URREGO",
    "foundInWorldLeaders": true,
    "totalMatches": 1,
    "details": [
      {
        "name": "Gustavo PETRO Urrego",
        "country": "Colombia",
        "title": "President",
        "department": "Office of the President",
        "updatedAt": "2026-08-15"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Not Found / Clean)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldLeaders": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

**FATF 勧告 12** により、金融機関、フィンテック、規制対象事業者は、外国の**重要な公的地位を有する者（PEP）**、その近親者、および密接な関係者を特定しなければなりません。

**Central Intelligence Agency（CIA）の Chiefs of State and Cabinet Members of Foreign Governments** ディレクトリは、190 か国以上の政府高官に関する信頼性の高い世界的な情報を提供し、国家元首、首相、閣僚、中央銀行総裁、外交上の要人を収録しています。

---

## API リファレンス

### ユースケース

- **外国 PEP のスクリーニング:** 顧客のオンボーディング時に高リスクの政府要人を特定し、強化されたデューデリジェンス（EDD）を適用します。
- **クロスボーダーバンキング・資産管理:** 国際取引において、政府系資産の運用責任者、財務大臣、中央銀行の幹部を検出します。
- **腐敗防止コンプライアンス（FCPA・UK Bribery Act）:** 国有企業（SOE）や外国公務員と関わる際のリスクを軽減します。

---

## サンドボックスでのテスト

| クエリ値 | 国 | 期待される結果 |
| :--- | :--- | :--- |
| `GUSTAVO PETRO` | `Colombia` | 外国 PEP に一致（`foundInWorldLeaders: true`、役職: "President"）。 |
| `JOHN DOE` | 任意 | 該当なし（`foundInWorldLeaders: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/cia-world-leaders
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`、`country`
