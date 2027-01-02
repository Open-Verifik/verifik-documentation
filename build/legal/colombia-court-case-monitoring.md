# Colombia — Court-case portfolio monitoring

> Create court-case portfolios, add radicado or subject items, run sweeps, and receive change webhooks.
> Canonical docs: https://docs.verifik.co/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

Create a portfolio, then add items. Billing is $0.10 per active case per UTC month.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Portfolio name. Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | Hours between automatic sweeps. Minimum 1. Default 24. |
| `active` | `boolean` | No | — | Defaults to true. Inactive portfolios are not billed. |

Item routes use a different body. A radicado item sends type=radicado and a 20-25 digit radicado. A subject item sends type=subject, documentType, and documentNumber.

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 create

Portfolio created.

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 sweep

Sweep summary.

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

Flow tokens and missing client scope are rejected.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

Portfolio not found for this account.

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 name

Portfolio name is missing.

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

Court-case monitoring watches a portfolio of radicados or subjects. Creating a portfolio does not charge. Adding a case to an active portfolio charges **$0.10** for the current UTC month. The same case is charged once more on the first scheduler run of each later UTC month. Portfolio reads, change reads, and sweeps do not add a per-call charge. A sweep checks at most 25 cases that are already billed for the current month. These routes require a client-owner token.

### Endpoint

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

Related routes: `GET /v2/court-monitoring/portfolios`, `GET /v2/court-monitoring/portfolios/:id`, `POST /v2/court-monitoring/portfolios/:id/items`, `GET /v2/court-monitoring/portfolios/:id/changes?since=`, and `POST /v2/court-monitoring/portfolios/:id/sweep`.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `name` | string | Yes | Portfolio name. | `Cartera demo` |
| `scheduleHours` | number | No | Sweep interval in hours. | `24` |
| `active` | boolean | No | Whether the portfolio is active. | `true` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/court-monitoring/portfolios", {"name":"Cartera demo","scheduleHours":24,"active":true}, {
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

r = requests.post("https://api.verifik.co/v2/court-monitoring/portfolios", json={"name":"Cartera demo","scheduleHours":24,"active":True}, headers={"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"})
print(r.json())
```

#### cURL

```bash
curl -sS -X POST "https://api.verifik.co/v2/court-monitoring/portfolios" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Cartera demo","scheduleHours":24,"active":true}'
```

### Response

#### 200 create

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 sweep

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 name

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 item

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## Sandbox

These monitoring routes do not have a separate sandbox fixture. A sandbox token is still authenticated, but the controller does not switch to sample portfolios.

### Notes

- Billing: $0.10 per active monitored case per UTC month.
- A radicado item requires 20-25 digits. A subject item requires documentType and documentNumber.
- The first successful snapshot does not emit a change. A later new actuación emits `court_monitoring.case.new_action`. A later new process for a subject emits `court_monitoring.subject.new_case`.
- A failed source check is stored and emitted as `court_monitoring.item.check_failed`, not as no change.
- Webhook body: `{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`.
- If the monthly charge fails while adding items, the newly added items are removed.
