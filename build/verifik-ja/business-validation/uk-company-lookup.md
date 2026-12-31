# 英国 — 企業照会

> 公式の企業登録簿で、英国の法人、取締役、ステータス、LEI、公告を検索・確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/uk-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/gb/company`

会社登録番号または登録法人名で、英国の公式企業登録簿を照会します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `companyNumber` | `string` | Conditional | — | 英国の会社登録番号（英数字 8 文字。例: 00048839、SC123456、NI123456）。companyName を省略する場合は必須です。 |
| `companyName` | `string` | Conditional | — | 登録法人名（例: BARCLAYS PLC）。companyNumber を省略する場合は必須です。 |

### Example Query

```json
{
  "companyNumber": "00048839"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "companyNumber": "00048839",
    "businessName": "BARCLAYS PLC",
    "lei": "213800LBQA1Y9L22JB70",
    "status": "ACTIVE",
    "creationDate": "1896-07-20T00:00:00Z",
    "jurisdiction": "GB",
    "legalAddress": {
      "addressLine1": "1 Churchill Place",
      "locality": "London",
      "postalCode": "E14 5HP",
      "country": "United Kingdom"
    },
    "publicNotices": [
      {
        "date": "2024-05-10",
        "type": "ANNUAL_RETURN",
        "description": "Confirmation statement with updates"
      }
    ]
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
  "message": "Either companyNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No British corporate record found for the provided query."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

**英国企業検索 API** は、グレートブリテンの公式企業登録簿を通じて、イングランド、ウェールズ、スコットランド、北アイルランドで設立された企業を確認します。

法的ステータス、8 文字の会社番号、Legal Entity Identifier（LEI）、設立日、登録事務所の住所、公式の届出書類をリアルタイムで取得し、KYB 確認と取引先スクリーニングを自動化できます。

---

## API リファレンス

### 注意事項

- **会社番号の正規化:** イングランドの標準的な会社番号は、先頭のゼロを含む 8 桁です（例: `00048839`）。スコットランドの法人は `SC`、北アイルランドの会社は `NI`、Limited Liability Partnership は `OC` で始まります。
- **グローバル LEI との連携:** 利用可能な場合、MiFID II と EMIR に基づく金融報告のコンプライアンスのため、事業体に紐づく 20 文字の ISO 17442 Legal Entity Identifier（`lei`）がレスポンスに含まれます。
- **企業の届出:** `publicNotices` リストには、公式の企業登録簿に記録された最新の確認書、決算書類の届出、ステータス変更が含まれます。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **活動中の英国 PLC（会社番号検索）** | `companyNumber: "00048839"` | `200 OK` — `businessName: "BARCLAYS PLC"`、`lei: "213800LBQA1Y9L22JB70"`、`status: "ACTIVE"`、ロンドンの住所と法定公告 |
| **活動中の英国 PLC（名称検索）** | `companyName: "BARCLAYS PLC"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `companyNumber: "00048839"` |
| **見つかりません** | `companyNumber: "99999999"` | `404 Not Found` — `code: "NotFound"` |
| **パラメータ不足** | `companyNumber` と `companyName` の両方を省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/gb/company
```

- クエリパラメータ: `companyNumber`、`companyName`
