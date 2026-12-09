# 🇨🇴 コロンビア — PEP（特別滞在許可）

> Migración Colombia の PEP（Permiso Especial de Permanencia）を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-pep-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/pep`

documentNumber と発行日 expeditionDate（DD/MM/YYYY）で照会します。同じフィールドの POST JSON にも対応します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | PEP 番号、数字のみ。15 桁（コロンビア固定）。例：123456789012345。 |
| `expeditionDate` | `string` | Yes | — | 発行日 DD/MM/YYYY（例：10/10/2024）。書類と一致させる。 |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "10/10/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "PEP",
    "documentNumber": "123456789012345",
    "status": "VIGENTE",
    "fullName": "MATEO VERIFIK"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "tnlkb"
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

**対象:** *Permiso Especial de Permanencia*（**PEP**）**入国許可**を所持するコロンビア在住 **ベネズエラ国民** — AML「政治的要人」スクリーニングではありません（[コロンビア PEP（AML）](/verifik-ja/identity-validation/colombia/colombian-politically-exposed-persons) を参照）。

| フィールド | ガイド |
| --- | --- |
| **`documentNumber`** | PEP 番号、**数字のみ**。コロンビアでは **常に 15 桁**。空白・句読点なしで 15 桁すべて送信。例：`123456789012345`。 |
| **`expeditionDate`** | 発行日 **`DD/MM/YYYY`**（例：`10/10/2024`）。必須。 |

一覧比較：[身分証明書ガイド](/verifik-ja/identity-validation/colombia/colombia-identity-documents-guide)。

### 備考(Notes)

- 日付は **`DD/MM/YYYY`** 形式です。
- **`GET`** / **`POST`** は同じ処理です。
- 上流の都合で **404** / **500** になる場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/pep
```

- Query params: `documentNumber`, `expeditionDate`
