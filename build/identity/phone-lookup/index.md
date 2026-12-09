# Global - Phone Lookup

> Look up a phone number worldwide via GET or POST /v2/look-ups/phone. Returns the listed owner name and related profile fields when available. Dynamic pricing — you pay for each data component returned.
> Canonical docs: https://docs.verifik.co/identity/phone-lookup/

## API Reference

### Endpoint

```
https://api.verifik.co/v2/look-ups/phone
```

The Phone Lookup service resolves a worldwide mobile or landline number to the **listed owner name** and related profile fields when there is a match. Send **`countryCode`** (numeric calling code) and **`phone`** (national number, no country prefix) via **GET** (query) or **POST** (JSON body). A successful `data` object includes `name`, `phone`, `countryCode`, and may include `score`, `gender`, `about`, `jobTitle`, `companyName`, `phones`, `addresses`, `internetAddresses`, `imId`, `access`, and `enhanced`. Use it for onboarding, fraud screening, and contact verification — not for OTP ownership proof.

To send an SMS or WhatsApp one-time code instead, see [Phone Validations](/resources/phone-validations).

#### Dynamic pricing

`/v2/look-ups/phone` is the **full bundle** and uses **dynamic pricing**: each request is charged the sum of the data components that actually came back. You never pay for a component that returned nothing.

| Component | What it adds to the response | Charged when | Same price as |
| --- | --- | --- | --- |
| **Identity** | `name`, `gender`, `addresses` | An owner identity is found | [`/v2/look-ups/id-enrichment`](/identity/phone-identity-enrichment) |
| **Line details** | `about` (carrier) | Line details are returned | [`/v2/look-ups/phone-basic`](/identity/phone-basic) |
| **Online presence** | `internetAddresses` | At least one registered online service is found | [`/v2/look-ups/phone-social`](/identity/phone-social) |
| **Standard listing** | `name` and basic profile fields | No identity match, but a standard listing is found | The Phone Lookup list price |

How a request is billed:

1. We first look for the **owner identity**.
2. Only if an identity is found do we also retrieve **line details** and **online presence**, and you pay for each one that returns data.
3. If no identity is found, we look for a **standard listing** and charge only the standard listing price.
4. If nothing is found, the response is a **404** and you are **not charged**.

Examples (your plan's prices apply):

- Identity + line details + online presence found → you pay **Identity + Line details + Online presence**.
- Identity + line details found, no online services → you pay **Identity + Line details**.
- No identity, standard listing found → you pay the **standard listing** price.
- Nothing found → **404**, no charge.

Cached answers are billed the same way, for the components the cached answer contains.

**Want a fixed price per call?** Call the single-component endpoints instead. Each one returns only its own data and always costs the same:

- [`/v2/look-ups/id-enrichment`](/identity/phone-identity-enrichment) — owner identity only.
- [`/v2/look-ups/phone-basic`](/identity/phone-basic) — line details only.
- [`/v2/look-ups/phone-social`](/identity/phone-social) — online presence only.

Per-plan prices for every component are listed on your dashboard pricing page. Send `includeCost=true` to get the charge in the response: `billing.components` lists each component charged and its credits, and `creditsCharged` is the total.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name           | Type   | Required | Description                                                                 |
| -------------- | ------ | -------- | --------------------------------------------------------------------------- |
| `countryCode`  | string | Yes      | Numeric calling code, not ISO2. Example: `57` for Colombia, `1` for the United States. |
| `phone`        | string | Yes      | National number of the line to look up, without the country prefix, spaces, or punctuation. |
| `includeCost`  | boolean | No      | `true` adds `creditsCharged` and the `billing.components` breakdown to the response. |

### Request

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/look-ups/phone",
  params: { countryCode: "57", phone: "3006094511" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ""
headers = {"Authorization": "Bearer <your_token>"}
conn.request("GET", "/v2/look-ups/phone?countryCode=57&phone=3006094511", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

### Response

#### 200

```json
{
  "data": {
    "about": "",
    "access": "",
    "addresses": [],
    "companyName": {},
    "countryCode": "57",
    "enhanced": "",
    "gender": "",
    "imId": "",
    "internetAddresses": [],
    "jobTitle": "",
    "name": "JANE DOE",
    "phone": "3006094511",
    "phones": [],
    "score": 0.9
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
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

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

### Notes

- **GET** and **POST** are both supported. POST accepts the same fields in a JSON body.
- `countryCode` is the **numeric calling code** (for example `57`), not an ISO2 country code such as `CO`.
- Send `phone` as the **national number only** — do not prefix the country code again.
- Profile fields beyond `name`, `phone`, and `countryCode` are optional and may be omitted.
- **Dynamic pricing:** the charge is the sum of the components returned (see above). For a fixed price per call, use the single-component endpoints.
- A **404** means no listing was found (or the calling code is unknown). **404s are never charged.**
- The request answers within 55 seconds. A slow lookup returns **409** with `Endpoint timed out, try again later.` and is not charged.
- There are no sandbox fixtures for this route. Temporary outages return **409** with `Endpoint out of service.`
- This endpoint does **not** prove the caller owns the handset. For OTP verification, use [Phone Validations](/resources/phone-validations).
