# Inter-American Development Bank (IDB) Sanctions

> Screen firms and individuals sanctioned by the Inter-American Development Bank Group for corrupt, fraudulent, or coercive practices.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

Screen firms and individuals sanctioned by the Inter-American Development Bank Group for corrupt, fraudulent, or coercive practices.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Full corporate or individual name to search. Required if document parameters are not provided. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Corporate Tax ID or national identity number. Required if fullName is not provided. |
| `documentType` | `string` | No | `CC` | Document type (e.g., NIT, EIN, CC, PAS). Default: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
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
    "foundInIADB": false,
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

The **Inter-American Development Bank (IDB / BID)** Sanctions List comprises firms and individuals that have been sanctioned by the IDB Group Sanctions Committee for engaging in prohibited practices—including fraud, corruption, collusion, and coercion—in connection with IDB-financed activities.

Sanctions imposed by the IDB Group include public debarment, conditional non-debarment, and reprimands, and are enforced globally across participating MDBs through the 2010 Cross-Debarment Agreement.

---

## API Reference

### Use Cases

- **Latin American Infrastructure Due Diligence:** Screen contractors and engineering firms bidding on infrastructure projects in Latin America and the Caribbean.
- **Cross-Debarment Verification:** Ensure compliance with multilateral bank sanctions before executing consortium or joint-venture agreements.
- **Vendor Integrity Programs:** Maintain an automated audit trail for supplier compliance under institutional anti-corruption guidelines.

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/iadb-sanctions` | Sanction record found (`foundInIADB: true`). |
| Even Document `10000002` | `/v2/iadb-sanctions` | Clean record (`foundInIADB: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- Query params: `fullName`, `documentNumber`, `documentType`
