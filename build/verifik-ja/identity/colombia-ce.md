# 🇨🇴 コロンビア — 外国人 CE（Cédula de Extranjería）

> Migración Colombia の CE を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-ce/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ce`

documentNumber と発行日 expeditionDate（DD/MM/YYYY）で照会します。同じフィールドの POST JSON にも対応します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | CE 番号、数字のみ。コロンビアでは通常 6–7 桁。例：712046、1156043。 Example: `987654321`. |
| `expeditionDate` | `string` | Yes | — | 発行日 DD/MM/YYYY（例：15/06/2020）。書類と一致させる。 |

### Example Query

```json
{
  "documentNumber": "987654321",
  "expeditionDate": "15/06/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CE",
    "documentNumber": "987654321",
    "status": "VIGENTE",
    "fullName": "MARIA EJEMPLO PEREZ"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "CE01A"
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
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### 書類要件

**対象:** コロンビアに合法居住する外国人で *Cédula de Extranjería*（**CE**）を所持。**コロンビア市民**（**`CC`**、`/v2/co/cedula`）やベネズエラ **PPT**・入国 **PEP** には使用しません。

| フィールド | ガイド |
| --- | --- |
| **`documentNumber`** | CE 番号、**数字のみ**（空白・句読点なし）。コロンビアでは CE は通常 **6 または 7 桁**（可変長）。例：`712046`、`1156043`。 |
| **`expeditionDate`** | 発行日 **`DD/MM/YYYY`** 形式（例：`15/06/2020`）。必須 — 形式誤りは **409** になりやすい。 |

一覧比較：[身分証明書ガイド](/verifik-ja/identity-validation/colombia/colombia-identity-documents-guide)。

### 備考(Notes)

- 日付は **`DD/MM/YYYY`** 形式です。
- **`GET`** / **`POST`** は同じ処理です。
- 上流の都合で **404** / **500** になる場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

- Query params: `documentNumber`, `expeditionDate`
