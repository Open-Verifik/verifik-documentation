# OFAC 身元照会

> OFAC 身元照会サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/ofac-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/ofac`

documentType と documentNumber、または fullName を用いて、米国財務省外国資産管理室（OFAC）の特別指定国民（SDN）および取引禁止対象者リストに対象が掲載されているかを確認します。結果は制裁コンプライアンス、貿易スクリーニング、KYC/AML ワークフローに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 照会する文書タイプ。 Example: `CC`. |
| `documentNumber` | `string` | No | — | 照会する文書番号。スペースやドットを含めずに入力してください。 Example: `80251972`. |
| `fullName` | `string` | No | — | documentType と documentNumber の代わりに、対象者または企業の氏名を直接指定できます。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200 (OFAC で該当なし)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80927603",
    "fullName": "MATEO ANDRES VERIFIK",
    "firstName": "MATEO ANDRES",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "ANDRES",
      "VERIFIK"
    ],
    "foundInOFAC": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 27, 2025 4:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "U4RBQ"
}
```

#### 200 (OFAC で該当あり)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "VILJ580411HSLLRN09",
    "fullName": "JUAN CARLOS VILLEGAS LOERA",
    "firstName": "JUAN CARLOS",
    "lastName": "VILLEGAS LOERA",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "VILLEGAS",
      "LOERA"
    ],
    "foundInOFAC": true,
    "details": {
      "fullLink": "https://sanctionssearch.ofac.treas.gov/Details.aspx?id=15785",
      "type": "Individual",
      "list": "SDN",
      "lastName": "VILLEGAS LOERA",
      "program": "SDNTK",
      "firstName": "Juan Carlos",
      "nationality": "",
      "title": "",
      "citizenship": "",
      "dateOfBirth": "11 Apr 1958",
      "placeOfBirth": "Culiacan, Sinaloa, Mexico",
      "remarks": "(Linked To: BUENOS AIRES SERVICIOS, S.A. DE C.V.; Linked To: ESTACIONES DE SERVICIOS CANARIAS, S.A. DE C.V.; Linked To: GASODIESEL Y SERVICIOS ANCONA, S.A. DE C.V.; Linked To: GASOLINERA ALAMOS COUNTRY, S.A. DE C.V.; Linked To: GASOLINERA Y SERVICIOS VILLABONITA, S.A. DE C.V.; Linked To: PETROBARRANCOS, S.A. DE C.V.; Linked To: SERVICIOS CHULAVISTA, S.A. DE C.V.)",
      "identifications": [
        {
          "type": "C.U.R.P.",
          "idNumber": "VILJ580411HSLLRN09",
          "country": "Mexico",
          "issueDate": null,
          "expireDate": null
        }
      ],
      "addresses": [
        {
          "address": "Calle Golfo de California No. 1635",
          "city": "Culiacan",
          "stateOrProvince": "Sinaloa",
          "postalCode": "",
          "country": "Mexico"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 27, 2025 4:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1LMO7"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (パラメーター不足)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (不正な文書タイプ)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

## API リファレンス

### ユースケース

- **制裁コンプライアンス:** OFAC の制裁対象となる取引禁止当事者との取引を回避します。
- **リスク軽減:** 米国および国際的な貿易規則による制裁リスクを軽減します。
- **KYC および AML:** 銀行・保険・不動産における顧客スクリーニングを強化します。

### 注意事項

- レスポンスには `foundInOFAC` が含まれ、該当する場合は SDN エントリへの `fullLink` などの OFAC 詳細メタデータが含まれます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ofac
```

- Query params: `documentType`, `documentNumber`, `fullName`
