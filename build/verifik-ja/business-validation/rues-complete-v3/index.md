# 🇨🇴 コロンビア — RUES 企業フル照会 (v3)

> コロンビア RUES で NIT と登録区分から企業のフル情報を取得します。GET /v3/co/rues-complete。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/rues-complete-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues-complete`

アプリホスト: GET https://verifik.app/v3/co/rues-complete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 必ず NIT。 |
| `documentNumber` | `string` | Yes | — | NIT（サーバー側で英数字以外を除去）。 Example: `1121329661`. |
| `category` | `string` | Yes | — | 必須。RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS。 |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "1121329661",
  "category": "RM"
}
```

コロンビアの **RUES**（*Registro Único Empresarial y Social*）から、**NIT** と **登録区分（category）** に基づき **フル** の企業情報を返します。要約のみ必要な場合は **`GET /v3/co/rues`** を利用してください（英語: [Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)）。

## API リファレンス

### メモ

- 上記以外のクエリ（**`municipality`**, **`chamber`**, **`page`** など）は **サポートされません**。
- レスポンス例の詳細は英語ページ [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3) を参照してください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

- Query params: `documentType`, `documentNumber`, `category`
