# India — EPIC (Voter ID) polling and voting information

> Retrieve assembly, part, and polling-place details for an Indian EPIC (Voter ID) from ECI-oriented sources via Verifik''s API.
> Canonical docs: https://docs.verifik.co/legal/voting-eci-epic/

### Endpoint

**GET** `https://api.verifik.co/v2/in/epic/votacion`

Send a GET request with required documentType=EPIC and the EPIC in documentNumber. The response is tailored to polling and voting-location data (not the name-only profile returned by GET /v2/in/epic).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be EPIC. |
| `documentNumber` | `string` | Yes | — | EPIC / Voter ID. Must be exactly 10 characters (alphanumeric, as issued). Example: `IHM2796746`. |

### Example Query

```json
{
  "documentType": "EPIC",
  "documentNumber": "IHM2796746"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "IHM2796746",
    "sectionNo": 1,
    "partNumber": "142",
    "partName": "Prafullakanan Deshapriya Bidyamandir (Balak)",
    "partNameLocal": "প্রফুল্লকানন দেশপ্রিয় বিদ্যামন্দির (বালক)",
    "partSerialNumber": 124,
    "assemblyName": "Rajarhat  Gopalpur",
    "assemblyNameLocal": "রাজারহাট গোপালপুর",
    "acNumber": 117,
    "districtName": "NORTH 24 PARGANAS",
    "districtNameLocal": "উত্তর 24 পরগণা",
    "stateName": "West Bengal",
    "stateNameLocal": "पश्चिम बंगाल",
    "parliamentName": "Dum dum",
    "parliamentNameLocal": null,
    "parliamentNo": "16",
    "buildingName": "Prafullakanan Deshapriya Bidyamandir (Balak)",
    "buildingNameLocal": "প্রফুল্লকানন দেশপ্রিয় বিদ্যামন্দির (বালক)",
    "buildingAddress": "Krishnapur",
    "buildingAddressLocal": "কৃষ্ণপুর",
    "roomDetails": "- ROOM-2"
  },
  "signature": {
    "dateTime": "March 25, 2026 10:54 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "0JXEN"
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
  "message": "missing documentNumber\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

This endpoint returns **where the voter is assigned to vote**: assembly, district, part (polling-section) details, building name, and related location fields—based on a valid **10-character EPIC** (*Elector's Photo Identity Card* number). It complements the [name-lookup API](/legal/epic-eci) when you need **polling-place context** for logistics, support, or compliance checks.

## What does this API validate?

The API returns electoral **location and assignment** data for a given EPIC, for example:

- **Constituency and part**: Assembly (AC) identifiers, part number and name, section serial where applicable.
- **Geography**: District, state, and parliamentary association where exposed by the source.
- **Polling place**: Building name, address, and any room or booth details returned for the EPIC.
- **EPIC match**: The query must use a full, valid **10-character** EPIC in `documentNumber`.

## API Reference

### Notes

- `documentNumber` must be **exactly 10 characters**; invalid length or format may return `409`.
- Field presence can vary by state and ECI data availability; `null` may appear for optional string fields.
- For **voter name and relative name** only, use [**GET /v2/in/epic**](/legal/epic-eci).

---

## Common use cases

- **Voter help desks**: Direct citizens to the correct polling station, AC, and building for an EPIC.
- **Logistics and field operations**: Pre-validate assignment before dispatch or in-person support.
- **Regulatory and audit workflows** where you must show which electoral geography an EPIC maps to at query time.

## Official sources and reliability

Verifik normalizes ECI-oriented electoral data so you can rely on a single API contract. Results depend on the official registry at lookup time; always handle `404` for EPICs that are invalid or not returned by the current source.

## Key benefits

- **End-to-end TLS** and a consistent JSON shape with a Verifik `signature` on success.
- **Complements name lookup**: Pair with `/v2/in/epic` for full KYC-style EPIC checks when both name and location are required.

## Compliance and security

Protect `Authorization` tokens and **never log** raw EPIC values in public analytics. Keep retention of electoral data within your policy and local law. Verifik enforces transport security and platform-level monitoring on the API edge.

## About Verifik

Verifik unifies access to global identity, vehicle, and registry services behind one security model, so you can add India electoral checks alongside your existing Verifik endpoints.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/in/epic/votacion
```

- Query params: `documentType`, `documentNumber`
