# 🇨🇱 Chile - Vehicle SOAP

> Query Chile vehicular SOAP certificate by license plate and policy number: status, insurer, owner, validity dates, and vehicle details.
> Canonical docs: https://docs.verifik.co/vehicle-validation/chile/vehicle-soap/

Chilean vehicular **SOAP** (*Seguro Obligatorio de Accidentes Personales*) lookup validates mandatory personal accident insurance for a vehicle registered in Chile. Query by **license plate** and **policy number** to retrieve insurer, owner, validity dates, and vehicle attributes from the AACH registry.

## Vehicle SOAP Lookup

### Endpoint

```
https://api.verifik.co/v2/cl/vehicle-soap
```

Query by **license plate** (`plate`) and **policy number** (`policyNumber`; the service uses the last four digits against the AACH registry). Typical fields include **status**, **insuranceCompany**, **ownerName**, **ownerRut**, **validFrom**, **validTo**, **brand**, **model**, **manufactureYear**, **engineNumber**, and **premium**—use for **insurance compliance**, **fleet onboarding**, and **claims** workflows.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Chilean license plate (Patente), 4–6 alphanumeric characters. | `HTRT86` |
| `policyNumber` | string | **Yes** | Policy number; the last four digits are used for the AACH SOAP lookup. | `94596506` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-soap", {
	params: { plate: "HTRT86", policyNumber: "94596506" },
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

url = "https://api.verifik.co/v2/cl/vehicle-soap"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "HTRT86", "policyNumber": "94596506"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"status": "VIGENTE",
		"plate": "HTRT86",
		"policyNumber": "94596506",
		"vehicleType": "AUTOMOVIL",
		"brand": "TOYOTA",
		"model": "COROLLA",
		"manufactureYear": "2019",
		"engineNumber": "ENG123456",
		"folioNumber": "FOL789",
		"insuranceCompany": "MAPFRE",
		"ownerName": "JUAN PEREZ LOPEZ",
		"ownerRut": "12.345.678-9",
		"validFrom": "01/01/2026",
		"validTo": "31/12/2026",
		"premium": "$50.000"
	},
	"signature": {
		"dateTime": "June 30, 2026 12:00 PM",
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
	"message": "missing plate\n"
}
```

### Notes

- **Sandbox mode:** plates **`BBCC12`**–**`BBCC21`** return fixed SOAP profiles (`BBCC15` = **VENCIDO**); **`HTRT86`** + **`policyNumber=94596506`** returns the live-style demo profile; **`ERR404`** returns **404**; unmapped plates return random **200**.
- **Sandbox examples:** `BBCC12`/`94590001` (sedan, MAPFRE), `BBCC18`/`94590007` (pickup, CHUBB), `HTRT86`/`94596506` (TOYOTA COROLLA demo).
- For general Chile **private vehicle** lookup, see [🇨🇱 Chile - Vehicle Information](/vehicle-validation/chile).
- Registry **availability** is environment-dependent; outages may return **409** timeout errors.
