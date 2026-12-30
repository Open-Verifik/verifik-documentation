# 米州開発銀行（IDB）の制裁

> 汚職、詐欺、強要の行為により米州開発銀行グループから制裁を受けた企業と個人を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

汚職、詐欺、強要の行為により米州開発銀行グループから制裁を受けた企業と個人を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 検索する企業または個人の正式名称。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 法人の納税者番号または国民識別番号。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: NIT、EIN、CC、PAS）。デフォルト: CC。 |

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
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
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
    "foundInIADB": false,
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

**米州開発銀行（IDB / BID）** の制裁リストには、IDB が融資する活動に関連して、詐欺、汚職、談合、強要などの禁止行為を行ったとして、IDB グループの制裁委員会から制裁を受けた企業と個人が掲載されています。

IDB グループが科す制裁には、公開の排除措置、条件付き非排除、譴責があり、2010 年の相互排除協定により、参加する国際開発金融機関（MDB）を通じて世界的に適用されます。

---

## API リファレンス

### ユースケース

- **ラテンアメリカのインフラ案件のデューデリジェンス:** ラテンアメリカ・カリブ地域のインフラ事業に入札する請負業者やエンジニアリング会社を照合します。
- **相互排除の確認:** コンソーシアムや合弁契約を結ぶ前に、国際開発金融機関の制裁を遵守していることを確認します。
- **取引先の健全性プログラム:** 組織の腐敗防止ガイドラインに基づき、サプライヤーのコンプライアンスに関する監査証跡を自動的に維持します。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/iadb-sanctions` | 制裁記録あり（`foundInIADB: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/iadb-sanctions` | 該当なし（`foundInIADB: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
