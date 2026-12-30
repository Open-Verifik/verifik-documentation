# フランス — SIRENE 企業登録簿

> SIREN、SIRET、または法人名を使い、公式の SIRENE 登録データでフランスの法人と事業所を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/france-company-sirene/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/company`

SIREN 識別子、事業所の SIRET 番号、または法人名で、フランスの公式企業登録簿を照会します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 法人の 9 桁の SIREN、または事業所の 14 桁の SIRET（例: 775670417）。companyName を省略する場合は必須です。 |
| `companyName` | `string` | Conditional | — | 正式な法人名または登録商号（例: LVMH）。documentNumber を省略する場合は必須です。 |

### Example Query

```json
{
  "documentNumber": "775670417"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "siren": "775670417",
    "siret": "77567041700051",
    "vatNumber": "FR81775670417",
    "businessName": "LVMH MOET HENNESSY LOUIS VUITTON",
    "status": "ACTIVE",
    "headquarters": {
      "address": "22 AVENUE MONTAIGNE",
      "postalCode": "75008",
      "city": "PARIS",
      "country": "FRANCE"
    },
    "officers": [
      {
        "role": "Président du Conseil d'Administration",
        "name": "ARNAULT BERNARD"
      }
    ],
    "financials": [
      {
        "year": 2023,
        "revenue": 86153000000,
        "netIncome": 15174000000,
        "currency": "EUR"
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
  "message": "Either documentNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No French corporate record found for the provided identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

**フランス企業確認 API** は、フランスの公式企業登録簿（SIRENE ディレクトリ）に接続し、フランスの管轄下で事業を行う企業、子会社、実際の事業所を認証します。

法人のステータス、9 桁の SIREN コード、14 桁の SIRET 識別子、欧州 VAT 番号、役員、年次財務報告を確認し、KYB やサプライヤーのデューデリジェンスの自動化に活用できます。

---

## API リファレンス

### 注意事項

- **SIREN と SIRET の違い:** **SIREN** は、法人全体に割り当てられる一意の 9 桁の識別子です。**SIRET** は 14 桁で、9 桁の SIREN に、個々の支店や施設を示す 5 桁の NIC（*Numéro Interne de Classement*）を加えたものです。
- **EU 域内 VAT の計算:** フランスでは、欧州 VAT 識別番号は、モジュロ 97 の計算により SIREN コードから直接導出されます: `FR + [12 + 3 * (SIREN % 97)] % 97 + SIREN`。
- **コーポレートガバナンス:** `officers` 配列には、公式の企業登録簿に届け出られた法定代理人、業務執行責任者（*Directeurs Généraux*）、取締役会メンバーが含まれます。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **活動中のフランス法人（SIREN 検索）** | `documentNumber: "775670417"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`、`siret: "77567041700051"`、`vatNumber: "FR81775670417"`、役員と財務情報 |
| **活動中のフランス法人（名称検索）** | `companyName: "LVMH"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `status: "ACTIVE"` |
| **見つかりません** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **パラメータ不足** | `documentNumber` と `companyName` の両方を省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/fr/company
```

- クエリパラメータ: `documentNumber`、`companyName`
