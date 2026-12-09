# 🇨🇴 法曹資格証明（有効性）

> コロンビアの法曹の登録・証明の有効性を documentType（CC/CE）、documentNumber、quality で照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/certificate-of-validity-for-legal-professionals/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/certificado/vigencia`

コロンビアの法曹の登録・資格の有効性を確認します。クエリに documentType（CC または CE のみ）、documentNumber、quality（例: ABG, JUEZPAZ, LT）を送ります。フィールド名 encalidad は API の表記どおりです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC または CE のみ。 |
| `documentNumber` | `string` | Yes | — | 照会する身分証番号。 Example: `123456789`. |
| `quality` | `string` | Yes | — | 職種コード（例: ABG, JUEZPAZ, LT）。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "quality": "ABG"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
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
  "message": "検証エラー（クエリ不足・不正、または documentType が CC/CE 以外）。"
}
```

### 備考(Notes)

- **`documentType`** は **CC / CE** のみ（NIT は不可）。
- **`quality`** は連携要件に合わせて選んでください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

- Query params: `documentType`, `documentNumber`, `quality`
