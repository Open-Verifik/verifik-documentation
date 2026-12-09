# 🌐 IP 지리적 위치

> GET /v2/ip-lookup으로 IPv4/IPv6 주소의 지리적 위치를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/ip-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ip-lookup`

IPv4/IPv6 주소의 지리적 위치를 조회하여 국가, 지역, 도시, ISP/ASN, 좌표, 시간대를 반환합니다. 사기 탐지, 접근 제어, 위험 점수에 사용하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ip` | `string` | Yes | — | IPv4 또는 IPv6 주소. Example: `8.8.8.8`. |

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

### 참고

- Sandbox: `8.8.8.8`; `192.168.100.1`–`192.168.100.10`; `192.168.100.99` → 404.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/ip-lookup
```

- Query params: `ip`
