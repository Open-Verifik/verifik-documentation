# 米国 — 運転免許証のバーコード（AAMVA PDF417）

> 生のバーコード文字列または書類裏面の画像から、AAMVA 規格に準拠した米国運転免許証の PDF417 バーコードを解析・検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity-validation/united-states/driver-license-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/barcode`

米国運転免許証の裏面バーコードのペイロードまたは画像を解析し、構造化された本人情報を抽出します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rawBarcode` | `string` | Conditional | — | ハードウェアの 2D バーコードスキャナーまたはクライアント SDK で取得した、生の ANSI/AAMVA PDF417 テキスト文字列。backImage を省略する場合は必須です。 |
| `backImage` | `string` | Conditional | — | 運転免許証の裏面の Base64 エンコード画像文字列、または公開 HTTPS URL。rawBarcode を省略する場合は必須です。 Example: `https://cdn.example.com/id-back-california.jpg`. |
| `licenseNumber` | `string` | No | — | 解析時に一致を確認するための、想定される運転免許証番号。 |
| `state` | `string` | No | — | 想定される米国の州の 2 文字の郵便略号（例: CA、FL、NY、TX）。 |

### Example Request Body

```json
{
  "backImage": "https://cdn.example.com/id-back-california.jpg",
  "state": "CA"
}
```

### Sample Responses

#### 200 (Barcode Decoded Successfully)

```json
{
  "data": {
    "iin": "636014",
    "issuerName": "California",
    "state": "CA",
    "licenseNumber": "D1234567",
    "firstName": "JOHN",
    "middleName": "QUINCY",
    "lastName": "PUBLIC",
    "dateOfBirth": "1990-01-15",
    "age": 36,
    "expirationDate": "2028-01-15",
    "issueDate": "2023-01-15",
    "isExpired": false,
    "isRealIdCompliant": true,
    "address": {
      "street": "123 EL CAMINO REAL",
      "city": "SACRAMENTO",
      "state": "CA",
      "postalCode": "95814"
    },
    "licenseClass": "C",
    "endorsements": "NONE",
    "restrictions": "NONE",
    "sex": "M",
    "height": "5-10",
    "eyeColor": "BRO",
    "rawAamva": {
      "DCA": "C",
      "DCB": "NONE",
      "DCD": "NONE",
      "DBA": "20280115",
      "DCS": "PUBLIC",
      "DAC": "JOHN",
      "DAD": "QUINCY",
      "DBD": "20230115",
      "DBB": "19900115",
      "DBC": "1",
      "DAY": "BRO",
      "DAU": "070 in",
      "DAG": "123 EL CAMINO REAL",
      "DAI": "SACRAMENTO",
      "DAJ": "CA",
      "DAK": "958140000",
      "DAQ": "D1234567"
    }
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
  "code": "MissingParameter",
  "message": "Either rawBarcode or backImage must be provided."
}
```

#### 422 (Unprocessable Entity)

```json
{
  "code": "UnreadableBarcode",
  "message": "Could not detect or decode a valid AAMVA PDF417 barcode from the provided image. Please ensure sufficient lighting and focus."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while processing the barcode data. Please retry."
}
```

**米国運転免許証バーコード API** は、米国の全 50 州、コロンビア特別区、米国領が発行する運転免許証および身分証明書の裏面にある PDF417 二次元バーコードをデコード、標準化、検証します。

American Association of Motor Vehicle Administrators（**AAMVA**）の Card Design Standard（CDS）に準拠するよう設計された API で、スキャナーの生の出力またはカメラ画像から、属性情報、書類の識別子、有効期限、REAL ID 準拠の表示、機械可読データのサブファイルを抽出します。

---

## API リファレンス

### 注意事項

- **AAMVA 発行者識別番号（IIN）:** 6 桁の数字の接頭辞は、公式の自動車行政基準に基づき発行管轄を示します（例: `636014` はカリフォルニア州、`636010` はフロリダ州、`636001` はニューヨーク州）。
- **REAL ID の確認:** `isRealIdCompliant: true` の書類は、国内線への搭乗と連邦施設への立ち入りに関する REAL ID Act の連邦法上の基準を満たしています。
- **年齢と有効期限の計算:** エンドポイントは、デコードした生年月日から対象者の年齢を自動計算し、現在の UTC 日付を基準に `isExpired` のブール値をリアルタイムで算出します。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **有効なカリフォルニア州 REAL ID バーコード** | `licenseNumber: "D1234567"`、`state: "CA"`（またはサンプルの `rawBarcode`） | `200 OK` — `verdict: "decoded"`, `firstName: "JOHN"`, `lastName: "DOE"`, `iin: "636014"`, `issuerName: "California"`, `isRealIdCompliant: true` |
| **読み取り不可 / 無効なバーコード** | `licenseNumber: "UNREADABLE"` or `rawBarcode: "INVALID"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **パラメータ不足** | `rawBarcode`、`backImage`、`licenseNumber` を省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/usa/driver-license/barcode
```

- 本文パラメータ: `rawBarcode`、`backImage`、`licenseNumber`、`state`
