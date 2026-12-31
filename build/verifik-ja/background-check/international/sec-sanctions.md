# 米国 SEC の制裁と執行措置

> U.S. Securities and Exchange Commission の執行措置、取引停止、PAUSE 警告リストで、個人と団体を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/sec-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/sec`

*エイリアスルート:* GET https://api.verifik.co/v2/sec-sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 個人名（役員、ブローカー、アドバイザー）または登録法人名。書類のパラメータを指定しない場合は必須です。 Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | 納税者識別番号または法人登録コード。fullName を指定しない場合は必須です。 |
| `documentType` | `string` | No | `CC` | 書類の種類（例: EIN、PAS、CC）。デフォルト: CC。 |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Enforcement Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSEC": true,
    "details": {
      "id": "us-sec-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "LOPEZ GARCIA CAPITAL CORP",
      "addresses": "100 Wall Street, New York, NY",
      "phones": "+1-800-555-0199",
      "emails": "compliance@sample-sec-entity.com",
      "sanctions": "SEC PAUSE Alert and Enforcement Action",
      "dataset": "us_sec_pause",
      "firstSeen": "2019-02-14",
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
    "foundInSEC": false,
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

**U.S. Securities and Exchange Commission（SEC）** は、投資家を保護し、公正で秩序ある効率的な市場を維持し、資本形成を促進する責任を負う連邦規制機関です。

SEC の執行記録には、民事差止訴訟、行政手続き、取引停止、および米国で登録や認可を受けていると偽る団体を示す **PAUSE リスト**（*Public Alert: Unregistered Soliciting Entities*）が含まれます。

---

## API リファレンス

### ユースケース

- **資本市場のデューデリジェンス:** 機関のオンボーディング前に、ブローカーディーラー、投資顧問、ファンドマネージャーを照合します。
- **投資家保護:** SEC の PAUSE リストに掲載された未登録団体による勧誘を特定します。
- **M&A における役員のスクリーニング:** 対象企業の役員や取締役に、有効な SEC の資格停止やペニーストック取引禁止がないことを確認します。

---

## サンドボックスでのテスト

| 対象者のクエリ | エンドポイント | 期待される結果 |
| :--- | :--- | :--- |
| 奇数の書類番号 `10000001` | `/v2/sec` | SEC の記録あり（`foundInSEC: true`）。 |
| 偶数の書類番号 `10000002` | `/v2/sec` | 該当なし（`foundInSEC: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/sec
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
