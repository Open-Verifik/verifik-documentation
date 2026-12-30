# 🌐 Géolocalisation IP

> Géolocalisez une adresse IPv4/IPv6 via GET /v2/ip-lookup.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/ip-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ip-lookup`

Ce service géolocalise une adresse IPv4 ou IPv6 et renvoie pays, région, ville, ISP/ASN, coordonnées et fuseau horaire. Utile pour détection de fraude, contrôle d'accès et scoring de risque.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ip` | `string` | Yes | — | Adresse IPv4 ou IPv6. Example: `8.8.8.8`. |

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

### Remarques

- Sandbox : `8.8.8.8` ; `192.168.100.1`–`192.168.100.10` ; `192.168.100.99` → 404.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ip-lookup
```

- Paramètres de requête : `ip`
