# EU テロリスト制裁（CP931）

> テロ対策に関する欧州連合の共通の立場 2001/931/CFSP に基づいて指定された個人とグループを照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/eu-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-terrorists`

テロ対策に関する欧州連合の共通の立場 2001/931/CFSP に基づいて指定された個人とグループを照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する個人またはグループの正式名称。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 書類番号。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: PAS、CC、DNI）。デフォルト: CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Designation Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUTerrorists": true,
    "details": {
      "id": "NK-EU-TERR-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "TERRORIST ALIAS 1;TERRORIST ALIAS 2",
      "birthDate": "1975-01-01",
      "countries": "eu",
      "identifiers": "EU99887766",
      "programs": "EU-TERR",
      "sanctions": "Common Position 2001/931/CFSP",
      "firstSeen": "2020-01-01T00:00:00",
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
    "foundInEUTerrorists": false,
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

テロ対策に関する欧州連合の制限措置の遵守は、すべての EU の個人、EU 加盟国の法律に基づいて設立された法人、および欧州連合内で行われるあらゆる事業に対して法的拘束力を持ちます。

**EU の共通の立場 2001/931/CFSP** と理事会規則 (EC) No 2580/2001 は、テロ行為に関与した個人、グループ、団体に対する具体的な制限措置を定め、資産凍結と資金提供の禁止を課しています。

---

## API リファレンス

### ユースケース

- **制裁・CTF コンプライアンス:** 欧州連合のテロ資金供与対策規制と資産凍結義務を遵守します。
- **クロスボーダー決済のスクリーニング:** SEPA や SWIFT の送金を実行する前に、受取人と送金人の名前を照合します。
- **顧客のオンボーディング:** 指定されたテロ組織や関係者の受け入れを防ぎます。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/eu-terrorists` | 指定記録あり（`foundInEUTerrorists: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/eu-terrorists` | 該当なし（`foundInEUTerrorists: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/eu-terrorists
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
