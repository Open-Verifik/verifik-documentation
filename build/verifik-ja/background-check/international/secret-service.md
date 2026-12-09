# U.S. Secret Service Most Wanted Fugitives

> Screen fugitives wanted by the U.S. Secret Service for major financial fraud, ransomware syndicates, bank fraud, and currency counterfeiting.
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/secret-service/

The **United States Secret Service (USSS)**, an agency of the **Department of Homeland Security**, investigates major financial crimes, transnational cybercrime, payment systems fraud, ransomware attacks, identity theft, and currency counterfeiting.

The USSS Most Wanted list tracks international suspects and cybercriminals facing federal indictments with active arrest warrants and multi-million dollar rewards.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/secret-service
```

### Headers

| Name          | Value              | Description |
| ------------- | ------------------ | ----------- |
| Content-Type  | `application/json` | Request format |
| Accept        | `application/json` | Response format |
| Authorization | `Bearer <token>`   | Client JWT authentication token |

### Parameters

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fullName` | string | **Conditional** | Full name or known alias of the individual to search. Required if document parameters are not provided. |
| `documentNumber` | string | **Conditional** | Document number. Required if fullName is not provided. |
| `documentType` | string | No | Document type (e.g., `PAS`, `CC`, `DNI`). Default: `CC`. |

### Use Cases

- **Anti-Fraud & Financial Crime Screening:** Detect suspects wanted for large-scale wire fraud, payment processor exploitation, or banking breaches.
- **Cybersecurity & Executive Due Diligence:** Screen key technical personnel and third-party contractors against federal cybercrime watchlists.
- **AML / SAR Investigations:** Cross-reference flagged transactions against Secret Service fugitives.

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/secret-service",
  params: {
    fullName: "MARIA ELENA LOPEZ GARCIA",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/secret-service"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
}
params = {
    "fullName": "MARIA ELENA LOPEZ GARCIA"
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/secret-service?fullName=MARIA%20ELENA%20LOPEZ%20GARCIA" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInSecretService": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/secret-service` | High-profile fugitive (`foundInSecretService: true`). |
| Even Document `10000002` | `/v2/secret-service` | Clean record (`foundInSecretService: false`). |
