# Peru - Vehicle Technical Inspection (CITV)

> Look up Peru MTC technical inspection certificates (CITV) by license plate via GET /v2/pe/vehiculo/inspeccion-tecnica. Returns the certifying company, certificate number, validity dates, result, and status.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/inspeccion-tecnica/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica`

Look up the technical inspection certificates (CITV) registered with Peru's Ministry of Transport (MTC) for a license plate. The response includes whether a certificate was found (found), whether one is currently valid (hasValidCertificate), the most recent certificate (latestCertificate), and every certificate returned by the source (…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Vehicle license plate, 5 to 8 letters or digits, without spaces. Example: V0R660. |
| `force` | `boolean` | No | — | Optional. Pass true or 1 to skip the stored result and query the MTC source again. |

### Example Query

```json
{
  "plate": "V0R660",
  "force": "true"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificates": [
      {
        "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
        "certificateNumber": "C-2026-365-657-000392",
        "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
        "documentType": "NRO DE CERTIFICADO",
        "observations": "Sin observaciones",
        "plate": "V0R660",
        "result": "APROBADO",
        "scope": "NINGUNO",
        "serviceType": "PARTICULAR",
        "status": "VIGENTE",
        "validFrom": "08/03/2026",
        "validUntil": "08/03/2027"
      }
    ],
    "found": true,
    "hasValidCertificate": true,
    "latestCertificate": {
      "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
      "certificateNumber": "C-2026-365-657-000392",
      "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
      "documentType": "NRO DE CERTIFICADO",
      "observations": "Sin observaciones",
      "plate": "V0R660",
      "result": "APROBADO",
      "scope": "NINGUNO",
      "serviceType": "PARTICULAR",
      "status": "VIGENTE",
      "validFrom": "08/03/2026",
      "validUntil": "08/03/2027"
    },
    "plate": "V0R660"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notes

- Send `plate` without spaces or hyphens (5 to 8 alphanumeric characters).
- `hasValidCertificate` is `true` when at least one certificate has status `VIGENTE`.
- `latestCertificate` is the first certificate returned by the MTC. `certificates` lists every record for that plate. `V0R660` currently has two valid certificates.
- A plate with no certificate, or a plate that is not 5 to 8 letters or digits, returns **404**.
- When the MTC source is unavailable, the API returns **409** with `Endpoint_out_of_service`.
- In **sandbox mode**, `ABC10001` returns a valid (`VIGENTE`) certificate and `ABC10002` returns an expired (`VENCIDO`) certificate.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

- Query params: `plate`, `force`
