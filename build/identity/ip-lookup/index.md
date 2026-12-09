# 🌐 IP Geolocation Lookup

> Geolocate an IPv4 or IPv6 address via GET /v2/ip-lookup. Returns country, region, city, ISP/ASN, and coordinates.
> Canonical docs: https://docs.verifik.co/identity/ip-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ip-lookup`

The IP Geolocation Lookup service geolocates an IPv4 or IPv6 address and returns country, region, city, ISP/ASN, coordinates, and timezone data. Use it for fraud screening, access control, and risk scoring when IP context is allowed in your workflow.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ip` | `string` | Yes | — | IPv4 or IPv6 address to geolocate. Example: `8.8.8.8`. |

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
    "region": "CA",
    "regionName": "California",
    "city": "Mountain View",
    "zip": "94043",
    "lat": 37.4056,
    "lon": -122.0775,
    "timezone": "America/Los_Angeles",
    "isp": "Google LLC",
    "org": "Google Public DNS",
    "as": "AS15169 Google LLC"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"ip\" is required"
}
```

### Notes

- **Sandbox mode:** `8.8.8.8` returns a fixed US demo row; `192.168.100.1`–`192.168.100.10` return Colombia fixtures; `192.168.100.99` returns **404**.
- Upstream **availability** may vary; outages can return **5xx** errors.
- Treat results as **network / location** signals under your privacy and fraud policies.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ip-lookup
```

- Query params: `ip`
