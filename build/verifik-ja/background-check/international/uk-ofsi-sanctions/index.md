# 英国 OFSI 統合制裁リスト

> ブレグジット後の SAMLA 制裁を遵守するため、英国の Office of Financial Sanctions Implementation（OFSI）と FCDO の統合リストで照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/uk-ofsi-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/ofsi`

ブレグジット後の SAMLA 制裁を遵守するため、英国の Office of Financial Sanctions Implementation（OFSI）と FCDO の統合リストで照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 対象者または企業の名称（例: ROMAN ABRAMOVICH）。 Example: `ROMAN ARKADYEVICH ABRAMOVICH`. |
| `documentNumber` | `string` | Conditional | — | 旅券番号、国民身分証番号、または会社登録番号。 |
| `documentType` | `string` | No | — | 書類の種類（例: PAS、CC）。 |

### Example Query

```json
{
  "fullName": "ROMAN ARKADYEVICH ABRAMOVICH"
}
```

### Sample Responses

#### 200 (Designated Target Detected)

```json
{
  "data": {
    "fullName": "ROMAN ARKADYEVICH ABRAMOVICH",
    "firstName": "ROMAN",
    "lastName": "ABRAMOVICH",
    "foundInOFSI": true,
    "details": {
      "groupID": "14212",
      "name": "Roman Arkadyevich ABRAMOVICH",
      "nameNonLatinScript": "Роман Аркадьевич Абрамович",
      "regimeName": "Russia (Sanctions) (EU Exit) Regulations 2019",
      "sanctionsImposed": [
        "Asset freeze",
        "Disqualification from acting as a company director",
        "Trust services sanctions",
        "Travel ban"
      ],
      "individualOrEntity": "Individual",
      "dob": "1966-10-24",
      "nationality": "Russia, Israel, Portugal",
      "passportNumber": "4509******",
      "lastUpdated": "2026-04-12"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "DAVID WILLIAMS",
    "firstName": "DAVID",
    "lastName": "WILLIAMS",
    "foundInOFSI": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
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

**HM Treasury** の一部門である **Office of Financial Sanctions Implementation（OFSI）** は、**Sanctions and Anti-Money Laundering Act 2018（SAMLA）** に基づき、英国の金融制裁を実施・執行する法定機関です。

英国の金融制裁は、英国の領土と領海内にいるすべての者、および世界のどこにいるかを問わずすべての英国の者（英国国民と英国で設立された法人）に適用されます。金融制裁への違反は重大な犯罪であり、最長 7 年の禁錮刑と、最大 £1 million（100 万ポンド）または違反額の 50% の民事制裁金が科されることがあります。

---

## 対象となる英国の制裁制度

OFSI の統合リストには、地政学的およびテーマ別の各制裁制度のもとで指定された 8,900 以上の個人、企業、船舶、航空機が掲載されています。

- **地域別の制裁:** ロシア、ベラルーシ、イラン、北朝鮮（DPRK）、シリア、ベネズエラ、ミャンマー。
- **テーマ別の制裁制度:** 世界的な腐敗防止、世界的な人権（*マグニツキー型*）、テロ対策、サイバー、化学兵器、偽情報。

---

## API リファレンス

### ユースケース

- **英国・ポンド建て金融取引:** GBP 建て、または英国の決済機関を経由する支払い、融資、エスクロー預託に、指定対象者が関与しないようにします。
- **企業・資産アドバイザリー:** 英国の信託サービス禁止規定を遵守するため、実質的支配者と信託の受益者を照合します。
- **海上・航空保険:** OFSI の指定リストに掲載された船舶や航空機の保険引受を防ぎます。

---

## サンドボックスでのテスト

| 対象者のクエリ | 期待される結果 |
| :--- | :--- |
| `ROMAN ABRAMOVICH` | 指定対象者に一致（`foundInOFSI: true`、資産凍結と取締役資格の剥奪）。 |
| `DAVID WILLIAMS` | 該当なし（`foundInOFSI: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/ofsi
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
