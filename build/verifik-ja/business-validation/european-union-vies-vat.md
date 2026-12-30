# 欧州連合 — VIES VAT 検証

> 欧州の公式な VAT 情報交換システム（VIES）で、欧州連合の VAT 識別番号をリアルタイムに検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/european-union-vies-vat/

### Endpoint

**GET** `https://api.verifik.co/v2/eu/vat`

欧州税務当局の公式登録簿を照会し、EU の VAT 識別番号の有効性と登録状況を確認します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | 加盟国の 2 文字の ISO 国コード（例: IE、FR、ES、DE、IT、NL、XI）。 |
| `vatNumber` | `string` | Yes | — | 国コードの接頭辞を除いた VAT 識別番号（例: 6388047V）。 |

### Example Query

```json
{
  "countryCode": "IE",
  "vatNumber": "6388047V"
}
```

### Sample Responses

#### 200 (Active VAT Number)

```json
{
  "data": {
    "valid": true,
    "countryCode": "IE",
    "vatNumber": "6388047V",
    "fullVatNumber": "IE6388047V",
    "businessName": "GOOGLE IRELAND LIMITED",
    "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
    "status": "ACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid / Inactive VAT Number)

```json
{
  "data": {
    "valid": false,
    "countryCode": "IE",
    "vatNumber": "0000000X",
    "fullVatNumber": "IE0000000X",
    "businessName": null,
    "address": null,
    "status": "INACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "InvalidParameter",
  "message": "countryCode must be a valid 2-letter ISO EU country code (e.g., IE, FR, ES, DE, IT)."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official European authority service is temporarily unavailable. Please retry shortly."
}
```

**欧州連合 VIES VAT 検証 API** は、欧州連合の全 27 加盟国および北アイルランド（`XI`）に登録された企業の付加価値税（VAT）識別番号をリアルタイムで検証します。

このエンドポイントは、欧州の公式な VAT 情報交換システムを照会して、VAT 番号が法的に有効かどうかを確認し、登録商号を検証し、標準化された企業住所を取得します。EU 域内の B2B 請求、Know Your Business（KYB）コンプライアンス、税務不正の防止に役立ちます。

---

## API リファレンス

### 注意事項

- **EU 域内の免税:** EU 加盟国間の越境取引に 0% の VAT リバースチャージを適用するには、欧州の公式機関による VAT 登録の検証が必須です。
- **国の接頭辞の扱い:** `countryCode` は ISO コード（例: `IE`）で、`vatNumber` は国の接頭辞なし（例: `6388047V`）で指定してください。API が `fullVatNumber` を自動的に組み立てます。
- **北アイルランド議定書:** EU 単一市場の枠組みで商品を取引する北アイルランドの企業は、特別な地域コード `XI` を使用します。
- **各国のデータ保護:** 一部の加盟国（ドイツやスペインなど）では、特定の二者間の同意が登録されていない限り、当局が企業名や住所を公開しない場合があります。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **有効な EU VAT（アイルランド）** | `countryCode: "IE"`, `vatNumber: "6388047V"` | `200 OK` — `valid: true`, `businessName: "GOOGLE IRELAND LIMITED"`, `fullVatNumber: "IE6388047V"` |
| **有効な EU VAT（フランス）** | `countryCode: "FR"`, `vatNumber: "81775670417"` | `200 OK` — `valid: true`, `businessName: "SE LVMH MOET HENNESSY LOUIS VUITTON"`, `fullVatNumber: "FR81775670417"` |
| **見つからない／無効な VAT** | `countryCode: "IE"`, `vatNumber: "999999999"` | `404 Not Found` — `code: "NotFound"`、VAT の記録が見つかりません |
| **パラメータの不足／無効** | `countryCode` または `vatNumber` を省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/eu/vat
```

- クエリパラメータ: `countryCode`、`vatNumber`
