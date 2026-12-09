# DEA 身元照会

> 米国 DEA のウォッチリストとの照合サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/dea-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/dea`

documentType と documentNumber、または fullName を用いて、米国麻薬取締局（DEA）のウォッチリストに対して個人または法人を照合します。本 API は、該当の有無に加え、該当する場合は公式 DEA 記録への URL を返します。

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

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

## API リファレンス

### ユースケース

- **規制遵守:** 米国連邦規則のもとでの DEA 関連フラグの確認。
- **不正防止:** 規制薬物取締記録に関連するリスクの特定。
- **KYC および AML:** 医療、製薬、物流、金融プログラムを支援します。

### 注意事項

- 公開された DEA 参照が存在する場合、`foundInDEA` および任意の `urlDEA` を返します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/dea
```

- Query params: `documentType`, `documentNumber`, `fullName`
