# OFAC Background Check

> OFAC background check service
> Canonical docs: https://docs.verifik.co/background-check/international/ofac-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/ofac`

Check whether a person or entity appears on the U.S. Treasury Office of Foreign Assets Control (OFAC) Specially Designated Nationals (SDN) and Blocked Persons List using documentType + documentNumber, or directly by fullName.

- U.S. Treasury OFAC SDN List
- Supports ID lookup or direct fullName
- Dates format: dd/mm/yyyy

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | The document type to resolve before screening (for example `CC`, `CURP`, `DNI`). See the Document Types guide for country-specific mandatory fields. |
| `documentNumber` | `string` | Conditional | — | Document number to consult, without spaces or periods. Required when querying via `documentType`. Example: `80251972`. |
| `fullName` | `string` | Conditional | — | Instead of `documentType` and `documentNumber`, pass the full name of the person or business directly. Example: `Mateo Verifik`. |

Provide either `fullName` OR `documentType` + `documentNumber`. Any date parameters (date of birth or expedition date) must use `dd/mm/yyyy` format.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200 (Clear)

Subject screened against OFAC SDN list with no match (foundInOFAC: false).

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80927603",
    "fullName": "MATEO ANDRES VERIFIK",
    "firstName": "MATEO ANDRES",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "ANDRES",
      "VERIFIK"
    ],
    "foundInOFAC": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 27, 2025 4:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "U4RBQ"
}
```

#### 200 (OFAC Match)

Subject matched on the OFAC SDN list (foundInOFAC: true) with full program, aliases, IDs, and addresses.

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "VILJ580411HSLLRN09",
    "fullName": "JUAN CARLOS VILLEGAS LOERA",
    "firstName": "JUAN CARLOS",
    "lastName": "VILLEGAS LOERA",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "VILLEGAS",
      "LOERA"
    ],
    "foundInOFAC": true,
    "details": {
      "fullLink": "https://sanctionssearch.ofac.treas.gov/Details.aspx?id=15785",
      "type": "Individual",
      "list": "SDN",
      "lastName": "VILLEGAS LOERA",
      "program": "SDNTK",
      "firstName": "Juan Carlos",
      "nationality": "",
      "title": "",
      "citizenship": "",
      "dateOfBirth": "11 Apr 1958",
      "placeOfBirth": "Culiacan, Sinaloa, Mexico",
      "remarks": "(Linked To: BUENOS AIRES SERVICIOS, S.A. DE C.V.; Linked To: ESTACIONES DE SERVICIOS CANARIAS, S.A. DE C.V.; Linked To: GASODIESEL Y SERVICIOS ANCONA, S.A. DE C.V.; Linked To: GASOLINERA ALAMOS COUNTRY, S.A. DE C.V.; Linked To: GASOLINERA Y SERVICIOS VILLABONITA, S.A. DE C.V.; Linked To: PETROBARRANCOS, S.A. DE C.V.; Linked To: SERVICIOS CHULAVISTA, S.A. DE C.V.)",
      "identifications": [
        {
          "type": "C.U.R.P.",
          "idNumber": "VILJ580411HSLLRN09",
          "country": "Mexico",
          "issueDate": null,
          "expireDate": null
        }
      ],
      "addresses": [
        {
          "address": "Calle Golfo de California No. 1635",
          "city": "Culiacan",
          "stateOrProvince": "Sinaloa",
          "postalCode": "",
          "country": "Mexico"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 27, 2025 4:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1LMO7"
}
```

#### 404 Not Found

Underlying identity document could not be resolved.

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 Missing Params

Neither fullName nor documentType + documentNumber was supplied.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 Invalid Type

Unsupported documentType value.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

> **INFO: Supported Document Types**
For the complete list of supported **Document Types** and their specific mandatory parameters, please visit the [Document Types](/background-check/document-types) guide.

**Note:** Dates (date of birth or expedition date) must be in `dd/mm/yyyy` format.

## Use Cases

- **Sanctions compliance:** Avoid dealing with blocked parties subject to OFAC enforcement.
- **Risk mitigation:** Reduce penalties from U.S. and international trade rules.
- **KYC and AML:** Strengthen customer screening in banking, insurance, and real estate.

## Notes

- Responses include `foundInOFAC` and, when present, OFAC detail metadata such as `fullLink`, `program`, `list`, `identifications`, and `addresses` for the SDN entry.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ofac
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Query params: `documentType` + `documentNumber`, or `fullName`.
