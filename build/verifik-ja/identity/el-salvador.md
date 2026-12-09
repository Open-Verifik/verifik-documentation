# Identity Verification in El Salvador

> Validate the identity of individuals in El Salvador with Verifik's KYC API. Connect with official sources and verify personal data in seconds.
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/el-salvador/

Verifik's Identity Verification API helps you authenticate Salvadoran citizens using official government data. It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the true identity of users, employees, or customers.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & DUI Number**: Supports *Documento Único de Identidad* (DUI).
-   **Identity Match**: Confirms that the name provided matches the DUI number.
-   **Date of Birth Verification**: Validates the date of birth matches the official records.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

## API Reference

### Endpoint

```
https://api.verifik.co/v2/sv/dui
```

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name           | Type    | Required | Description                                    |
| -------------- | ------- | -------- | ---------------------------------------------- |
| `documentNumber` | string | Yes      | DUI number without spaces. |
| `dateOfBirth` | string | Yes      | Date of birth in `DD/MM/YYYY` format. |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/sv/dui", {
  params: { documentNumber: "123456789", dateOfBirth: "01/12/1995" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/sv/dui");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "documentNumber" => "123456789",
    "dateOfBirth" => "01/12/1995"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v2/sv/dui?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/sv/dui"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "123456789", "dateOfBirth": "01/12/1995"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    url := "https://api.verifik.co/v2/sv/dui?documentNumber=123456789&dateOfBirth=01/12/1995"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Authorization", "Bearer "+getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### Response

#### 200

```json
{
  "data": {
    "documentNumber": "123456789",
    "fullName": "Juan Pérez"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "SV001"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing dateOfBirth"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
    "code": "InternalServerError",
    "message": "Server error."
}
```

### Notes

- Birth date is required and must be in `DD/MM/YYYY`.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Official Sources & Reliability

We connect directly with official Salvadoran government sources to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYC checks to prevent fraud without adding friction for your users.
-   **Instant Results**: Process verifications in seconds, perfect for real-time digital onboarding.
-   **Trusted Data**: Rely on data sourced directly from official records.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, El Salvador, and beyond.
