# 🇨🇴 コロンビア — 国民ID（拡張）

> CC 番号と発行日で拡張属性を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

documentType=CC、documentNumber、発行日 date（DD/MM/YYYY）。同じ項目の POST JSON にも対応。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC のみ。 |
| `documentNumber` | `string` | Yes | — | 番号（空白・句読点なし）。 Example: `123456789`. |
| `date` | `string` | Yes | — | 文書 発行日 DD/MM/YYYY。 Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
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
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 11:42 AM"
  }
}
```

#### 404 (未検出)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (上流障害 / パラメータ不正)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (上流障害 / パラメータ不正) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

### 備考(Notes)

- **`date`** は **発行日**（生年月日ではありません）。
- **404 と 409 のセマンティクス**: 404 は公的に確認された不一致にのみ返されます。公的機関のサーバーダウンやタイムアウト時は、課金なしで **409 `Endpoint_out_of_service`** が返されます。
- 機微な個人データが含まれる場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
