# Colombian Police Record Check

> Colombian police record check — pending judicial matters via GET or POST /v2/co/policia/consultar
> Canonical docs: https://docs.verifik.co/background-check/colombia-police-record-check/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/consultar`

The Colombian Police Record Check verifies whether a person has pending matters with Colombian judicial authorities, in accordance with Article 248 of the Colombian Constitution. Send documentType and documentNumber via GET (query) or POST (JSON body). A successful data object includes documentType, documentNumber, firstName, lastName,…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document type. Valid values: CC, CE, PPT, PA, DP. DP is Documento Diplomático. PPT is accepted; the Policía portal maps it like a passport. |
| `documentNumber` | `string` | Yes | — | Document number of the person to consult, without spaces or points. Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "details": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES de conformidad con lo establecido en el artículo 248 de la Constitución Política de Colombia."
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7QS69"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Document Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE,PPT,PA,DP]"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

> **INFO**
For the complete list of supported **Document Types** and their specific mandatory parameters, please visit the [Document Types](/background-check/document-types) guide.

See the product page: [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/).

## API Reference

### Notes

- **GET** and **POST** are both supported. POST accepts the same fields in a JSON body.
- The Policía portal prints **apellidos then nombres**. Verifik returns given names first: `firstName` `LILIA MANUELA`, `lastName` `LESPORT FERNANDEZ`, `fullName` `LILIA MANUELA LESPORT FERNANDEZ`, and `arrayName` as given names then surnames.
- Production `data.details` is only the **NO TIENE** / **REGISTRA ASUNTOS** sentence. The constitutional legend is stripped.
- When the Policía portal cannot print the certificate online, the API still returns **200**. `data.details` is the official in-person sentence (“El resultado de su consulta no puede ser generado…”). That page is not a **404**. Name fields are included only when Verifik already has them cached.
- Sandbox responses may also include `legend`. Do not treat `legend` as a guaranteed production field.
- Allowed `documentType` values are **CC**, **CE**, **PPT**, **PA**, and **DP** (Documento Diplomático). **PPT** is accepted; the portal maps it like a passport.
- This route does not require an expedition `date` (RNMC does).
- Temporary upstream or captcha failures return **409** with `Endpoint_out_of_service` or `captcha_failed`.
- For pending corrective measures, use [Colombia - Verify Police Compliance with Corrective Measures](/background-check/colombia-police-compliance-corrective-measures) (`GET /v2/co/policia/rnmc`).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/consultar
```

- Query params: `documentType`, `documentNumber`
