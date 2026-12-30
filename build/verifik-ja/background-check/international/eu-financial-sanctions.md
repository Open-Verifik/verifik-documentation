# EU 統合金融制裁（FSF）

> EEAS と DG FISMA が管理する欧州連合の統合金融制裁ファイル（FSF）で、個人と団体を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

EEAS と DG FISMA が管理する欧州連合の統合金融制裁ファイル（FSF）で、個人と団体を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する氏名または会社名。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 書類番号。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: PAS、CC、DNI、NIT）。デフォルト: CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUFinancialSanctions": false,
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

**欧州連合の統合金融制裁データベース（FSF）** は、**欧州対外行動庁（EEAS）** と金融安定・金融サービス・資本市場同盟総局（**DG FISMA**）が管理する公式データベースです。

資産凍結、資金や経済資源の提供禁止、分野別の制限など、理事会規則に基づく EU の金融制裁の対象となるすべての個人、グループ、団体を収録しています。

---

## API リファレンス

### ユースケース

- **必須の EU 制裁スクリーニング:** 金融機関において、欧州連合の資産凍結命令と貿易制限を遵守します。
- **貿易・輸出のデューデリジェンス:** 取引先、荷受人、買い手を照合し、EU の制裁対象者との禁止取引を防ぎます。
- **取引先・法人の KYC:** 実質的支配者と法人を、欧州の制限措置と照合します。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/eu-financial-sanctions` | 制裁記録あり（`foundInEUFinancialSanctions: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/eu-financial-sanctions` | 該当なし（`foundInEUFinancialSanctions: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
