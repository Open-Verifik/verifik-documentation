# 世界銀行の資格停止対象企業・個人

> 汚職、詐欺、談合の行為により、世界銀行が融資する契約から排除されたサプライヤー、請負業者、個人を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/world-bank/

### Endpoint

**GET** `https://api.verifik.co/v2/world-bank`

汚職、詐欺、談合の行為により、世界銀行が融資する契約から排除されたサプライヤー、請負業者、個人を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する会社名または個人名。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 税務登録 ID または国民識別番号。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: NIT、EIN、CC、PAS）。デフォルト: CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Debarment Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInWorldBank": true,
    "details": {
      "supplierId": 999999,
      "name": "MARIA ELENA LOPEZ GARCIA",
      "type": "F",
      "country": "United States",
      "address": "1818 H Street NW, Washington, DC 20433",
      "debarFromDate": "2022-01-01",
      "debarToDate": "2027-01-01",
      "debarReason": "Fraudulent Practices",
      "ineligibilityStatus": "Debarred"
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
    "foundInWorldBank": false,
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

**World Bank Listing of Ineligible Firms & Individuals** には、制裁を受け、世界銀行が融資する契約の受注資格がないと宣言された企業と個人が掲載されています。排除措置は、詐欺、汚職、談合、強要、妨害の行為に対し、世界銀行グループの制裁手続きに基づいて決定されます。

2010 年の **Agreement for Mutual Enforcement of Debarment Decisions（多国間相互排除協定）** により、1 年を超える排除措置は、参加する国際開発金融機関（IDB、ADB、EBRD、AfDB）によって相互に適用されます。

---

## API リファレンス

### ユースケース

- **調達・入札のコンプライアンス:** 契約を発注する前に、入札するエンジニアリング会社やコンサルタントが多国間の排除措置を受けていないことを確認します。
- **多国間融資のコンプライアンス:** 排除対象団体への下請けを禁じる国際開発プロジェクトの指針を遵守します。
- **法人取引先のオンボーディング:** 公共事業やインフラ案件のグローバルサプライヤーとコンソーシアムのパートナーを照合します。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/world-bank` | 排除措置の記録あり（`foundInWorldBank: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/world-bank` | 該当なし（`foundInWorldBank: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/world-bank
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
