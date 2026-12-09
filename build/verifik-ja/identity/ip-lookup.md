# 🌐 IP ジオロケーション

> GET /v2/ip-lookup で IPv4/IPv6 アドレスをジオロケーションします。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/ip-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ip-lookup`

IPv4/IPv6 アドレスをジオロケーションし、国、地域、都市、ISP/ASN、座標、タイムゾーンを返します。不正検知、アクセス制御、リスクスコアリングに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ip` | `string` | Yes | — | IPv4 または IPv6 アドレス。 Example: `8.8.8.8`. |

### Example Query

```json
{
  "ip": "8.8.8.8"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "country": "United States",
    "countryCode": "US",
    "city": "Mountain View",
    "isp": "Google LLC"
  },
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

### 備考

- Sandbox: `8.8.8.8`; `192.168.100.1`–`192.168.100.10`; `192.168.100.99` → 404.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ip-lookup
```

- Query params: `ip`
