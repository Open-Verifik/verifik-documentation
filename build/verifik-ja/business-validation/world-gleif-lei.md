# グローバル — 取引主体識別子（GLEIF LEI）

> 20 文字の ISO 17442 LEI 登録簿で、世界の法人、親会社との関係、国際的な規制上の識別子を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/world-gleif-lei/

### Endpoint

**GET** `https://api.verifik.co/v2/world/lei`

20 文字の ISO 17442 LEI コード、現地の企業登録番号、法人名、または法域で、国際的に検証された事業体を検索します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lei` | `string` | Conditional | — | 英数字 20 文字の ISO 17442 Legal Entity Identifier（例: 5493006MHB84DD0ZWV18）。他の条件を指定しない場合は必須です。 |
| `companyName` | `string` | Conditional | — | 検索する正式な企業名（例: ALPHABET INC.）。 |
| `registrationNumber` | `string` | No | — | 現地の企業登録番号または商工会議所の番号（例: 5786925）。 |
| `countryCode` | `string` | No | — | 法域を示す 2 文字の ISO 3166-1 alpha-2 国コード（例: US、GB、DE）。 |

### Example Query

```json
{
  "lei": "5493006MHB84DD0ZWV18"
}
```

### Sample Responses

#### 200 (Active LEI Record)

```json
{
  "data": {
    "lei": "5493006MHB84DD0ZWV18",
    "businessName": "ALPHABET INC.",
    "status": "ACTIVE",
    "jurisdiction": "US-DE",
    "registrationNumber": "5786925",
    "legalAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    },
    "headquartersAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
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
  "message": "At least one search parameter (lei, companyName, or registrationNumber) must be supplied."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No entity found matching the specified LEI identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official global corporate registry is temporarily unavailable. Please retry shortly."
}
```

**Global Legal Entity Identifier（LEI）API** は、国際標準 **ISO 17442** に基づき Global Legal Entity Identifier Foundation（GLEIF）が統括する、世界規模の企業登録簿を照会します。

200 以上の法域で、国際的な金融取引の相手方、多国籍企業、子会社、機関取引事業体を確認し、Dodd-Frank、EMIR、MiFID II、バーゼル III などの世界的な金融規制の要件を満たせます。

---

## API リファレンス

### 注意事項

- **ISO 17442 の構造:** LEI コードは 20 文字の英数字で、Local Operating Unit（LOU）を識別する 4 文字、予約文字 2 文字（`00`）、事業体識別子 12 文字、チェックディジット 2 桁（モジュロ 97）で構成されます。
- **法域の ISO コード:** `jurisdiction` 文字列では、該当する場合に ISO 3166-2 の行政区画コードを使用します（例: 米国デラウェア州は `US-DE`）。
- **年次更新の監査:** Legal Entity Identifier は、登録者が毎年更新する必要があります。`status` フィールドは、公式のグローバル企業登録簿における現在の有効状況を示します。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **活動中の事業体（20 文字の LEI 検索）** | `lei: "5493006MHB84DD0ZWV18"` | `200 OK` — `businessName: "ALPHABET INC."`, `status: "ACTIVE"`, `jurisdiction: "US-DE"`, `registrationNumber: "5786925"` |
| **活動中の事業体（会社名検索）** | `companyName: "ALPHABET INC."` | `200 OK` — `lei: "5493006MHB84DD0ZWV18"`, `businessName: "ALPHABET INC."` |
| **見つかりません** | `lei: "00000000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **パラメータ不足** | `lei`、`registrationNumber`、`companyName` をすべて省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/world/lei
```

- クエリパラメータ: `lei`、`companyName`、`registrationNumber`、`countryCode`
