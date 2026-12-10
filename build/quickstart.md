# Quickstart

> Make your first Verifik API call — create an account, get a token, try a free masked lookup, and call the Colombia cédula API in cURL, Node.js and Python.

> Canonical docs: https://docs.verifik.co/quickstart/
{/* DRAFT. Remove `unlisted: true` and every "To confirm" admonition before publishing. */}

# Quickstart

Make your first Verifik API call: create an account, get a token, try a free lookup that masks part of the name, then call the Colombia cédula API.

## 1. Create an account and get your API key {#create-account}

[Create a free Verifik account](https://access.verifik.co/sign-up/6332941ccde4f719d9c00f9e). New accounts get **$10 in welcome credit**, and most APIs use no credit in sandbox mode (see [pricing](https://verifik.co/en/pricing/)). You manage the account in the dashboard at [app.verifik.co](https://app.verifik.co/).

Your API key is a bearer token (JWT). Request a one-time code by email, then confirm it to receive the token. Both calls are documented in [API Key Access via Email](/authentication/api-key-access-via-email); there is a [phone version](/authentication/api-key-access-via-phone) too.

```bash title="1 · Request the code (sent to your email)"
curl -X POST "https://api.verifik.co/v2/projects/email-login?email=you@example.com" \
  -H "Accept: application/json"
```

```bash title="2 · Confirm the code and receive your token"
curl -X POST "https://api.verifik.co/v2/projects/email-login/confirm" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","otp":"123456"}'
```

```json title="Response"
{
  "data": {
    "accessToken": "<jwt>",
    "tokenType": "bearer"
  }
}
```

Store the token in an environment variable. The examples below read it from `VERIFIK_TOKEN`.

```bash
export VERIFIK_TOKEN="<paste data.accessToken here>"
```

> **WARNING: Keep it secret**
Use the token from your server only. Never put it in a browser bundle, a mobile app or a public repository.

Already signed in? You can also create or copy an API token in Smart-Agent under [**Settings → API Tokens**](https://ai.verifik.co/settings/api-key), the same place the [MCP setup](/ai/mcp) uses.

## 2. Try it free, no key {#try-free}

Before you spend any credit, call a public endpoint. Set `DOCUMENT_NUMBER` to your own document number, or one you are allowed to check. It needs **no token** and returns the person's name **partly masked**, so you can see the shape of a real response safely.

```bash title="Free lookup · no Authorization header"
curl -G "https://api.verifik.co/v2/co/public/cedula" \
  --data-urlencode "documentType=CC" \
  --data-urlencode "documentNumber=$DOCUMENT_NUMBER"
```

### How the masking works {#masking}

Each word of the name keeps its first two and last two letters; the letters in between become `*`. For example, `MORALES` comes back as `MO***ES` and `CASTRO` as `CA**RO`. The response below is an illustration with a made-up name (CARLOS ANDRES MORALES CASTRO), not a real record.

```json title="200 · response"
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstLastName": "…",
    "firstName": "CA**OS AN**ES",
    "fullName": "CA**OS AN**ES MO***ES CA**RO",
    "gender": "M",
    "lastName": "MO***ES CA**RO",
    "nameSplitConfidence": "high",
    "names": "…",
    "secondLastName": "…"
  }
}
```

| Field | What it means |
| --- | --- |
| `documentNumber`, `documentType` | Echo of what you sent. |
| `firstName`, `lastName`, `fullName` | Given names, surnames and full name, masked. |
| `gender` | `"M"` or `"F"`. When the source does not return gender, Verifik infers it from the first given name (for example CARLOS → `"M"`, CARLA → `"F"`). |
| `nameSplitConfidence` | `"high"` or `"low"`. When the source returns the name as one string, Verifik splits it into given names and surnames itself; this says how sure that split is. Treat `"low"` as a hint to check `names`, `firstLastName` and `secondLastName`. |
| `names`, `firstLastName`, `secondLastName` | Shown as `…` here. |

:::caution[To confirm — blocker]
Today the live endpoint returns `names`, `firstLastName` and `secondLastName` **unmasked**. They must be masked or removed in the API before this page is published.

A free response is **not certified**: unlike the authenticated API it has no `signature` and no `id`. Use it to explore the format, not as proof of identity.

### Free endpoints {#free-endpoints}

| Endpoint | Coverage | Parameters |
| --- | --- | --- |
| `GET /v2/co/public/cedula` | 🇨🇴 Colombia | `documentType`, `documentNumber` |
| `GET /v2/br/public/cedula` | 🇧🇷 Brazil | `documentType`, `documentNumber`, `dateOfBirth` (DD/MM/YYYY) |
| `GET /v2/pe/public/cedula`, `/v2/ar/public/cedula`, `/v2/cl/public/cedula` | 🇵🇪 Peru · 🇦🇷 Argentina · 🇨🇱 Chile | `documentType`, `documentNumber` |
| `GET /v2/ve/public/cedula` | 🇻🇪 Venezuela | `documentNumber` |
| `GET /v2/{co,br,pe,ar,cl}/public/vehicle` | Vehicles | `plate` |
| `GET /v2/co/public/registraduria/votacion` | 🇨🇴 Colombia · voting place | `documentNumber` |

Accepted `documentType` values change with the country and the endpoint. Check the page for each one before you call it: [Colombia](/identity/colombia), [Brazil](/identity/brazil), [Peru](/identity/peru), [Argentina](/identity/argentina), [Chile](/identity/chile), [Venezuela](/identity/venezuela) and the [vehicle pages](/vehicle-validation/colombia).

:::caution[To confirm]
Which of these Verifik wants listed publicly, rate limits (no limit headers are returned today), and the masked output of each (only the Colombia cédula call was checked end to end).

## 3. Make your first call: cédula Colombia {#first-call}

Look up a Colombian citizen with `GET /v2/co/cedula`. Send the token from step 1 as a bearer token.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | For this endpoint, `CC` (cédula de ciudadanía) or `PPT` (temporary protection permit). Other endpoints accept other values; see [Colombia ID Verification API](/identity/colombia). |
| `documentNumber` | string | Yes | 5 to 10 characters, without spaces or periods. |

#### cURL

```bash
curl -G "https://api.verifik.co/v2/co/cedula" \
  --data-urlencode "documentType=CC" \
  --data-urlencode "documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js (fetch)

```js
const params = new URLSearchParams({
  documentType: "CC",
  documentNumber: "10000001",
});

const res = await fetch(`https://api.verifik.co/v2/co/cedula?${params}`, {
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.code}: ${body.message}`);

console.log(body.data.fullName);
```

#### Python (requests)

```python
import os
import requests

res = requests.get(
    "https://api.verifik.co/v2/co/cedula",
    params={"documentType": "CC", "documentNumber": "10000001"},
    headers={
        "Accept": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    timeout=30,
)

body = res.json()
if not res.ok:
    raise RuntimeError(f"{res.status_code} {body.get('code')}: {body.get('message')}")

print(body["data"]["fullName"])
```

> **INFO: Sandbox mode**
There is no separate sandbox host: sandbox mode is a setting on your account at `https://api.verifik.co`. While it is on, calls return synthetic test data and spend no credit (OCR Scan Studio, Scan Pro and Scan Agent are still billed). Test number `10000001` returns the person below; `10000001`–`10000010` are fixed test people, `90040401` returns `404` and `90050001` returns `500`. See [how sandbox mode works](/access/usage-mau-and-sandbox#verification-apis).

> **INFO: Production**
For real records, turn sandbox mode off and send a real number to the same URL. This lookup is billed per call (list price $0.30; see [pricing](https://verifik.co/en/pricing/)). Reference: [Colombia ID Verification API](/identity/colombia).

## 4. Read the response {#read-response}

The authenticated API wraps the record in a signed envelope: `data` holds the person, `signature` certifies the response and `id` identifies it. Names come back in full.

```json title="200 · response (shape from the docs; values are the sandbox mode test person)"
{
  "data": {
    "arrayName": ["MARIA", "ELENA", "LOPEZ", "GARCIA"],
    "documentNumber": "10000001",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "<date and time>",
    "message": "Certified by Verifik.co"
  },
  "id": "<response id>"
}
```

| Field | What it means |
| --- | --- |
| `data` | The record found for the document you sent. |
| `documentType`, `documentNumber` | Echo of your request. |
| `firstName`, `lastName` | Given names and surnames, as registered. |
| `fullName` | Given names followed by surnames. |
| `arrayName` | The same name split into words, given names first. |
| `signature` | `message` is `"Certified by Verifik.co"`; `dateTime` is when it was issued. |
| `id` | Identifier of this response. |

| | Free lookup (step 2) | Authenticated (step 3) |
| --- | --- | --- |
| Token needed | No | Yes, bearer token |
| Name | Masked with `*` | Full |
| `signature` and `id` | Not present | Present |
| Cost | Free | Billed per call; free in sandbox mode |

## 5. Handle errors {#errors}

| HTTP | Code · message | When | What to do |
| --- | --- | --- | --- |
| `401` | — | Token missing or rejected. The body points to the login routes. | Send `Authorization: Bearer <token>`. |
| `400` | `ERROR` · `invalid_otp` | Wrong one-time code when confirming the email login. | Request a new code and retry. |
| `404` | `NotFound` · `invalid_email` | The email is not registered. | Check the address or create an account. |
| `404` | `NotFound` · `Record not found.` | No record exists for that document. | Check the number and type. |
| `409` | `MissingParameter` · `missing documentType` / `missing documentNumber` | A required parameter is missing. | Send both parameters. |
| `409` | `MissingParameter` · `documentType must be one of: [CC,PPT]` | Unsupported document type on `/v2/co/cedula`. | Use `CC` or `PPT`. |
| `409` | `Endpoint_out_of_service` | The official source is temporarily unavailable. | Retry later. |

See the [API Reference status codes](/api-reference/overview) for the full list.

:::caution[To confirm]
Out-of-credit error (per the backend source, not yet observed live: `403` with `{"message":"You don't have enough credits to perform this action","code":"FORBIDDEN"}`), `429` behavior for these endpoints (the API Reference says to check `Retry-After`, but no such header was seen on the free endpoint).

## 6. Next steps {#next-steps}

- [Webhooks](/resources/webhooks): get notified when asynchronous work finishes.
- [Coverage explorer](https://verifik.co/en/coverage/): every country and API, with parameters and price per plan.
- [SmartCheck catalog](/smartcheck): browse the documented endpoints.
- [AI & MCP](/ai/mcp): connect Cursor, Claude or Codex to the catalog at `mcp.verifik.co`.
- [Pricing](https://verifik.co/en/pricing/): welcome credit, pay as you go and plans.
