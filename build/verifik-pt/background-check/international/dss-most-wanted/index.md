# Diplomatic Security Service (DSS) Most Wanted

> Screen fugitives and suspects wanted for passport forgery, visa fraud, counterintelligence, and terrorism with active bounties under the Rewards for Justice program.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

Screen fugitives and suspects wanted for passport forgery, visa fraud, counterintelligence, and terrorism with active bounties under the Rewards for Justice program.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Full name or known alias of the individual to search. Required if document parameters are not provided. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Document number. Required if fullName is not provided. |
| `documentType` | `string` | No | `CC` | Document type (e.g., PAS, CC, DNI). Default: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

The **Diplomatic Security Service (DSS)** is the law enforcement and security arm of the **U.S. Department of State**. DSS investigates transnational crimes that threaten diplomatic security, including international passport and visa fraud, human smuggling, counterintelligence, and international terrorism.

Through the **Rewards for Justice (RFJ)** program, the State Department offers substantial monetary rewards for information leading to the arrest or conviction of high-profile international fugitives.

---

## API Reference

### Use Cases

- **Identity Verification & Travel Screening:** Flag individuals suspected of passport tampering, visa falsification, or stolen credentials.
- **High-Risk Background Checks:** Identify subjects with active federal bounties under the Rewards for Justice program.
- **Immigration & Onboarding Due Diligence:** Screen foreign nationals and contractor candidates against international diplomatic security registries.

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/dss-most-wanted` | Record found (`foundInDSS: true`). |
| Even Document `10000002` | `/v2/dss-most-wanted` | Clean record (`foundInDSS: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- Query params: `fullName`, `documentNumber`, `documentType`
