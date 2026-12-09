# 🇨🇱 チリ — 公共交通車両

> GET /v2/cl/transport-vehicle でチリ公共交通 RNT を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

GET /v2/cl/transport-vehicle でチリ公共交通 RNT を照会します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Chilean license plate. Example: `BBCC12`. |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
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

チリの公共交通車両検証サービスは **RNT** 登録を照会し、バス等の公共交通ナンバーに紐づく事業者・サービス・車両情報を取得できます。

## 公共交通車両照会

### 備考

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Query params: `plate`
