# U.S. Secret Service 最重要指名手配逃亡者

> 大規模な金融詐欺、ランサムウェア組織、銀行詐欺、通貨偽造で U.S. Secret Service に指名手配されている逃亡者を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/secret-service/

### Endpoint

**GET** `https://api.verifik.co/v2/secret-service`

大規模な金融詐欺、ランサムウェア組織、銀行詐欺、通貨偽造で U.S. Secret Service に指名手配されている逃亡者を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する個人の氏名または既知の別名。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 書類番号。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: PAS、CC、DNI）。デフォルト: CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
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
    "foundInSecretService": false,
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

**Department of Homeland Security** の機関である **United States Secret Service（USSS）** は、重大な金融犯罪、越境サイバー犯罪、決済システム詐欺、ランサムウェア攻撃、個人情報の盗用、通貨偽造を捜査します。

USSS の Most Wanted リストには、連邦で起訴され、有効な逮捕状と数百万ドル規模の懸賞金が出ている国際的な容疑者やサイバー犯罪者が掲載されています。

---

## API リファレンス

### ユースケース

- **不正防止・金融犯罪スクリーニング:** 大規模な通信詐欺、決済代行業者の悪用、銀行への不正侵入で手配されている容疑者を検出します。
- **サイバーセキュリティ・役員のデューデリジェンス:** 主要な技術者や外部請負業者を、連邦のサイバー犯罪ウォッチリストと照合します。
- **AML / SAR 調査:** 警告対象の取引を Secret Service の逃亡者リストと照合します。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/secret-service` | 重要逃亡者（`foundInSecretService: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/secret-service` | 該当なし（`foundInSecretService: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/secret-service
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
