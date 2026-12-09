# EU Terrorists Sanctions (CP931)

> Screen individuals and groups designated under the European Union Common Position 2001/931/CFSP on combating terrorism.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/eu-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-terrorists`

Screen individuals and groups designated under the European Union Common Position 2001/931/CFSP on combating terrorism.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Full name of the individual or group to search. Required if document parameters are not provided. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Document number. Required if fullName is not provided. |
| `documentType` | `string` | No | `CC` | Document type (e.g., PAS, CC, DNI). Default: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Designation Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUTerrorists": true,
    "details": {
      "id": "NK-EU-TERR-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "TERRORIST ALIAS 1;TERRORIST ALIAS 2",
      "birthDate": "1975-01-01",
      "countries": "eu",
      "identifiers": "EU99887766",
      "programs": "EU-TERR",
      "sanctions": "Common Position 2001/931/CFSP",
      "firstSeen": "2020-01-01T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUTerrorists": false,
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

Compliance with European Union restrictive measures on combating terrorism is legally binding on all EU individuals, legal entities incorporated under the law of an EU Member State, and any business conducted within the European Union.

The **EU Common Position 2001/931/CFSP** and Council Regulation (EC) No 2580/2001 establish specific restrictive measures directed against persons, groups, and entities involved in terrorist acts, enforcing asset freezes and prohibitions on making funds available.

---

## API Reference

### Use Cases

- **Sanctions & CTF Compliance:** Comply with European Union anti-terrorism financing regulations and asset freezing obligations.
- **Cross-Border Payments Screening:** Screen beneficiaries and remitter names prior to executing SEPA and SWIFT wire transfers.
- **Customer Onboarding:** Prevent onboarding of designated terrorist entities or affiliated individuals.

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/eu-terrorists` | Designation found (`foundInEUTerrorists: true`). |
| Even Document `10000002` | `/v2/eu-terrorists` | Clean record (`foundInEUTerrorists: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/eu-terrorists
```

- Query params: `fullName`, `documentNumber`, `documentType`
