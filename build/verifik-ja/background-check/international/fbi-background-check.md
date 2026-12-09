# FBI 身元照会

> FBI 身元照会サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/fbi-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

documentType と documentNumber、または fullName を用いて、FBI 公開記録を検索します。該当する場合、レスポンスには本人確認フィールドおよび対象者の公開 FBI URL が含まれることがあります。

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
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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

- **本人確認:** FBI が公開する情報に対して文書を検証します。
- **コンプライアンス:** 機微なポジションや取引のスクリーニングを支援します。
- **不正防止:** 関係構築の前に身元を確認します。

### 注意事項

- 公開された FBI ページが存在する場合、`foundInFBI` および任意の `urlFBI` を返します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/fbi
```

- Query params: `documentType`, `documentNumber`, `fullName`
