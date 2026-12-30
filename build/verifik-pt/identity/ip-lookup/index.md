# 🌐 Geolocalização IP

> Geolocalize um endereço IPv4/IPv6 via GET /v2/ip-lookup.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/ip-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ip-lookup`

Este serviço geolocaliza um endereço IPv4 ou IPv6 e retorna país, região, cidade, ISP/ASN, coordenadas e fuso horário. Use para detecção de fraude, controle de acesso e pontuação de risco.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ip` | `string` | Yes | — | Endereço IPv4 ou IPv6. Example: `8.8.8.8`. |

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

### Notas

- Sandbox: `8.8.8.8`; `192.168.100.1`–`192.168.100.10`; `192.168.100.99` → 404.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ip-lookup
```

- Parâmetros de consulta: `ip`
