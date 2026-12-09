# 🇨🇴 コロンビア — 兵役状況

> コロンビア市民証（CC）で兵役（situación militar）を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

クエリで documentType=CC と documentNumber を送ります。CC（市民証）のみ有効です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 必ず CC。CE・PPT などはこのエンドポイントでは拒否されます。 |
| `documentNumber` | `string` | Yes | — | 照会する市民証番号。 Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "ソースに応じた住所または案内テキスト",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "姓 名",
    "place": "記録上の場所テキスト",
    "remissSince": "該当する場合の日付または状態テキスト",
    "state": "兵役状況のテキスト"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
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
  "message": "検証エラー（クエリ不足または documentType が CC 以外）。"
}
```

### 備考(Notes)

- **`documentType`** は **`CC`** のみ有効です。
- フィールド内容は公式ソース上のレコードにより異なる場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Query params: `documentType`, `documentNumber`
