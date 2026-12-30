# 米国医療除外リスト（HHS OIG LEIE）

> 米国 HHS Office of Inspector General の List of Excluded Individuals and Entities（LEIE）で、医療提供者と団体を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/health-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/health-exclusions`

米国 HHS Office of Inspector General の List of Excluded Individuals and Entities（LEIE）で、医療提供者と団体を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する医療提供者の氏名または会社名。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | National Provider Identifier（NPI）、納税者番号、または身分証番号。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: NPI、EIN、PAS、CC）。デフォルト: CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Exclusion Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
      "lastSeen": "2024-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInHealthExclusions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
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

**List of Excluded Individuals and Entities（LEIE）** は、Social Security Act の第 1128 条および第 1156 条に基づき、**U.S. Department of Health and Human Services Office of Inspector General（HHS OIG）** が管理しています。

LEIE に掲載された医療従事者、診療所、薬局、請求代行業者は、Medicare、Medicaid、TRICARE などの連邦医療プログラムへの参加と、その支払いの受領を禁じられています。除外対象者を雇用または契約した医療機関には、民事制裁金（Civil Monetary Penalties、CMP）が必ず科されるおそれがあります。

---

## API リファレンス

### ユースケース

- **医療提供者の資格審査:** 医師、看護師、専門医、事務職員を、受け入れ前と雇用期間中に定期的に照合します。
- **取引先・サプライヤーのスクリーニング:** 医療機器サプライヤー、薬局、請求代行業者が、連邦医療プログラムに請求できる資格を持つことを確認します。
- **CMP 制裁金の予防:** 連邦の除外対象となっている医療団体との契約によって生じる法定の制裁を防ぎます。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/health-exclusions` | 除外記録あり（`foundInHealthExclusions: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/health-exclusions` | 該当なし（`foundInHealthExclusions: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/health-exclusions
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
