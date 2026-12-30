# Diplomatic Security Service（DSS）最重要指名手配

> 旅券偽造、ビザ詐欺、防諜、テロで指名手配され、Rewards for Justice プログラムの懸賞金がかけられている逃亡者や容疑者を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

旅券偽造、ビザ詐欺、防諜、テロで指名手配され、Rewards for Justice プログラムの懸賞金がかけられている逃亡者や容疑者を照合します。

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
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

**Diplomatic Security Service（DSS）** は、**U.S. Department of State** の法執行・警備部門です。国際的な旅券・ビザ詐欺、密入国の斡旋、防諜、国際テロなど、外交上の安全を脅かす越境犯罪を捜査します。

Department of State は **Rewards for Justice（RFJ）** プログラムを通じて、重要な国際逃亡者の逮捕または有罪判決につながる情報に多額の報奨金を提供しています。

---

## API リファレンス

### ユースケース

- **本人確認・渡航審査:** 旅券の改ざん、ビザの偽造、盗難身分証の使用が疑われる個人にフラグを付けます。
- **高リスクの身元調査:** Rewards for Justice プログラムで連邦の懸賞金がかけられている人物を特定します。
- **入国管理・オンボーディングのデューデリジェンス:** 外国籍者や請負業者の候補者を、国際的な外交警備の登録簿と照合します。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/dss-most-wanted` | 記録あり（`foundInDSS: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/dss-most-wanted` | 該当なし（`foundInDSS: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
