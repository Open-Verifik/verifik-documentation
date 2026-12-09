# 🌐 IP 地理定位

> 通过 GET /v2/ip-lookup 对 IPv4/IPv6 地址进行地理定位。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/ip-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ip-lookup`

本服务对 IPv4/IPv6 地址进行地理定位，返回国家、地区、城市、ISP/ASN、坐标和时区。适用于欺诈检测、访问控制和风险评分。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ip` | `string` | Yes | — | 要定位的 IPv4 或 IPv6 地址。 Example: `8.8.8.8`. |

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

### 说明

- Sandbox：`8.8.8.8`；`192.168.100.1`–`192.168.100.10`；`192.168.100.99` → 404。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/ip-lookup
```

- Query params: `ip`
