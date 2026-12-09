# 🇨🇴 コロンビア — 司法手続きの詳細

> 手続き番号でコロンビアの特定事件の詳細（当事者・行為）を取得します（Rama Judicial）。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso`

processNumber を パスの最後のセグメントとして付けます。通常は 司法手続き 一覧の llaveProceso です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | パスパラメータ。7 文字以上。 |

### Sample Responses

#### 200

```json
{
  "data": {
    "processNumber": "18738473",
    "details": {},
    "subjects": [],
    "actions": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 30, 2022 1:26 PM"
  },
  "id": "ABC12"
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
  "message": "\"processNumber\" length must be at least 7 characters long"
}
```

### 備考(Notes)

- **`processNumber`** は **パス**に付けます（Explorer ではフィールド名のみの場合があります）。
- **409** は未指定・短すぎる番号などで返りやすいです。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

- Query params: `processNumber`
