# 🇨🇴 コロンビア — SIGEP（氏名検索）

> フルネームでコロンビア SIGEP の公務員・契約者ディレクトリを検索します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/sigep-public-servant-by-name/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/name`

fullName で検索します。証明書番号がある場合は SIGEP（文書） を使ってください。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Yes | — | 検索するフルネーム。 Example: `FRANCIA ELENA MARQUEZ MINA`. |

### Example Query

```json
{
  "fullName": "FRANCIA ELENA MARQUEZ MINA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "legend": "",
    "records": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:46 AM"
  },
  "id": "4ROH0"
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
  "message": "missing fullName\n"
}
```

### 備考(Notes)

- **`fullName`** 未指定は **409** になりやすいです。
- **`records`** が空でも **200** の場合があります。
- 上流障害時は **409** `Endpoint_out_of_service` となることがあります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/name
```

- Query params: `fullName`
