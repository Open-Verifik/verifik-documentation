# Argentina — Health Worker & Medical Professional Verification (SISA / REFEPS)

> Validate Argentine physicians, dentists, psychologists, nurses, and healthcare professionals across national and provincial jurisdictions via the Federal Health Professionals Registry (REFEPS / SISA / Ministerio de Salud).
> Canonical docs: https://docs.verifik.co/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

Validate Argentine physicians, dentists, psychologists, nurses, and healthcare professionals across national and provincial jurisdictions via the Federal Health Professionals Registry (REFEPS / SISA). Also available via alias GET /v2/ar/cedula/medico-profesional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Argentine DNI (e.g. 20123456 or 28456789). Required if fullName is omitted. |
| `documentType` | `string` | No | — | Document type: DNI (default). |
| `fullName` | `string` | Conditional | — | Full name of the medical professional. Required if DNI is omitted. |
| `matricula` | `string` | No | — | Provincial or national professional license number (optional filter). |
| `force` | `boolean` | No | — | Bypass recent lookup cache and trigger fresh verification. |

### Example Query

```json
{
  "documentNumber": "20123456",
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "20123456",
    "fullName": "ANDREA GOMEZ",
    "profession": "MÉDICO",
    "specialty": "CARDIOLOGÍA",
    "jurisdiction": "BUENOS AIRES",
    "licenseNumber": "142857",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "documentNumber": "20123456",
        "fullName": "ANDREA GOMEZ",
        "profession": "MÉDICO",
        "specialty": "CARDIOLOGÍA",
        "licenseNumber": "142857",
        "licenseType": "PROVINCIAL",
        "jurisdiction": "BUENOS AIRES",
        "status": "HABILITADO",
        "source": "SISA - Registro Federal de Profesionales de la Salud (REFEPS)"
      }
    ],
    "checkedSources": [
      "SISA_REFEPS_ARGENTINA",
      "MINISTERIO_SALUD_ARGENTINA"
    ],
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Health worker record not found for the provided identifier."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber (DNI) or fullName is required."
}
```

Validates and verifies medical professionals and healthcare practitioners across the Argentine Republic by **DNI (`documentNumber`)** or **Full Name (`fullName`)**, with optional professional license number (**`matricula`**).

The service queries the official **Registro Federal de Profesionales de la Salud (REFEPS)** integrated in the **Sistema de Información Sanitaria Argentino (SISA)** of the **Ministerio de Salud de la Nación (MSAL)**, confirming professional license numbers, degree titles, specialties, provincial health authority, and authorization status.

- **National and Provincial Scope:** Unifies records across the 23 provinces and the Autonomous City of Buenos Aires (CABA).
- **Comprehensive Health Disciplines:** Validates physicians (*médicos*), dentists (*odontólogos*), psychologists, nurses, pharmacists, and biochemists.
- **Accredited Specialties:** Confirms medical and clinical specialties registered with provincial colleges and the national ministry.

---

## API Reference

### Notes

- Use either `documentNumber` (DNI) or `fullName`.
- `matricula` can be supplied alongside `documentNumber` or `fullName` to narrow down provincial registrations.
- In sandbox mode, test DNIs include `20123456` (Médico - Cardiología) and `28456789` (Médico - Pediatría).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ar/health-worker
```

- Query params: `documentNumber`, `documentType`, `fullName`, `matricula`, `force`
