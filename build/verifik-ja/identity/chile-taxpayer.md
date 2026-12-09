# チリ — 納税者（RUT）照会

> RUT でチリの納税者記録を照会します。税務関連ソースから構造化された氏名フィールドを取得し、KYB、請求書発行、ベンダー確認に活用できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/chile-taxpayer/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/taxpayer`

税務登録 に整合した氏名フィールドおよび識別子を返します。KYB、仕入先オンボーディング、RUT が 登録納税者 データと一致する必要のある 請求書 検証に最適です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | RUT を指定する必要があります。 |
| `documentNumber` | `string` | Yes | — | 納税者番号（数字のみ。フォーマットはサービス側で正規化されます）。 Example: `263007905`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "263007905"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RICHARD",
      "DANIEL",
      "BARBERA",
      "MARICHAL"
    ],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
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
  "message": "documentNumber maximum length exceeded.\n"
}
```

本エンドポイントは、チリの **RUT** に対する **税務向け** の本人確認データを取得する場合に使用します（戸籍 cedula のフローではありません）。**RUN / 戸籍** 照会向けの **[チリの本人確認](/identity/chile)**（`v2/cl/cedula`）を補完します。

## API リファレンス

### 注意事項

- 戸籍登録の **RUN** による本人一致照会には **`v2/cl/cedula`** を優先して使用してください。**RUT 納税者** 記録を真実の情報源とする場合は **`v2/cl/taxpayer`** を使用します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/taxpayer
```

- Query params: `documentType`, `documentNumber`
