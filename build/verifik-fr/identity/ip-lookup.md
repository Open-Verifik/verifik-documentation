# 🌐 Géolocalisation IP

> Géolocalisez une adresse IPv4/IPv6 via GET /v2/ip-lookup.

> Canonical docs: https://docs.verifik.co/verifik-fr/identity/ip-lookup/
### Endpoint

```
https://api.verifik.co/v2/ip-lookup
```

Ce service géolocalise une adresse **IPv4 ou IPv6** et renvoie pays, région, ville, ISP/ASN, coordonnées et fuseau horaire. Utile pour **détection de fraude**, **contrôle d'accès** et **scoring de risque**.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `ip` | string | Yes | Adresse IPv4 ou IPv6. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ip-lookup", {
  params: { ip: "8.8.8.8" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ip-lookup"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"ip": "8.8.8.8"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "country": "United States",
    "countryCode": "US",
    "city": "Mountain View",
    "isp": "Google LLC"
  },
  "signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### Remarques

- Sandbox : `8.8.8.8` ; `192.168.100.1`–`192.168.100.10` ; `192.168.100.99` → 404.
