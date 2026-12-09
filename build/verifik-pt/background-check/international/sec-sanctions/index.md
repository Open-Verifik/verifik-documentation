# U.S. SEC Sanctions & Enforcement

> Screen individuals and entities against U.S. Securities and Exchange Commission enforcement actions, trading suspensions, and the PAUSE alert list.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/sec-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/sec`

*Alias route:* GET https://api.verifik.co/v2/sec-sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Individual name (executive, broker, advisor) or registered legal entity name. Required if document parameters are not provided. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Tax identification number or corporate registration code. Required if fullName is not provided. |
| `documentType` | `string` | No | `CC` | Document type (e.g., EIN, PAS, CC). Default: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Enforcement Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSEC": true,
    "details": {
      "id": "us-sec-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "LOPEZ GARCIA CAPITAL CORP",
      "addresses": "100 Wall Street, New York, NY",
      "phones": "+1-800-555-0199",
      "emails": "compliance@sample-sec-entity.com",
      "sanctions": "SEC PAUSE Alert and Enforcement Action",
      "dataset": "us_sec_pause",
      "firstSeen": "2019-02-14",
      "lastSeen": "2024-01-01"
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
    "foundInSEC": false,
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

The **U.S. Securities and Exchange Commission (SEC)** is the federal regulatory body responsible for protecting investors, maintaining fair, orderly, and efficient markets, and facilitating capital formation.

The SEC enforcement registry tracks civil injunctive actions, administrative proceedings, trading suspensions, and the **PAUSE list** (*Public Alert: Unregistered Soliciting Entities*), which identifies entities falsely claiming to be registered or licensed in the U.S.

---

## API Reference

### Use Cases

- **Capital Markets Due Diligence:** Screen broker-dealers, investment advisors, and fund managers prior to institutional onboarding.
- **Investor Protection:** Identify solicitations originating from unregistered entities on the SEC PAUSE list.
- **M&A Executive Screening:** Ensure target company officers and directors have no active SEC disqualifications or penny stock bars.

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/sec` | SEC record found (`foundInSEC: true`). |
| Even Document `10000002` | `/v2/sec` | Clean record (`foundInSEC: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/sec
```

- Query params: `fullName`, `documentNumber`, `documentType`
