# Argentina — Verificação de profissionais de saúde e médicos (SISA / REFEPS)

> Valide médicos, dentistas, psicólogos, enfermeiros e profissionais de saúde argentinos em jurisdições nacionais e provinciais por meio do registro federal de profissionais de saúde (REFEPS / SISA / Ministerio de Salud).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

Valide médicos, dentistas, psicólogos, enfermeiros e profissionais de saúde argentinos em jurisdições nacionais e provinciais por meio do registro federal de profissionais de saúde (REFEPS / SISA). Também disponível pelo alias GET /v2/ar/cedula/medico-profesional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI argentino (por exemplo, 20123456 ou 28456789). Obrigatório se fullName for omitido. |
| `documentType` | `string` | No | — | Tipo de documento: DNI (padrão). |
| `fullName` | `string` | Conditional | — | Nome completo do profissional de saúde. Obrigatório se o DNI for omitido. |
| `matricula` | `string` | No | — | Número de registro profissional provincial ou nacional (filtro opcional). |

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

Valida e verifica médicos e profissionais de saúde em toda a República Argentina por **DNI (`documentNumber`)** ou **nome completo (`fullName`)**, com número de registro profissional opcional (**`matricula`**).

O serviço consulta o **Registro Federal de Profesionales de la Salud (REFEPS)** oficial, integrado ao **Sistema de Información Sanitaria Argentino (SISA)** do **Ministerio de Salud de la Nación (MSAL)**, confirmando números de registro profissional, títulos, especialidades, autoridade sanitária provincial e situação da habilitação.

- **Abrangência nacional e provincial:** unifica registros das 23 províncias e da Cidade Autônoma de Buenos Aires (CABA).
- **Ampla cobertura de áreas da saúde:** valida médicos (*médicos*), dentistas (*odontólogos*), psicólogos, enfermeiros, farmacêuticos e bioquímicos.
- **Especialidades credenciadas:** confirma especialidades médicas e clínicas registradas nos conselhos provinciais e no ministério nacional.

---

## Referência da API

### Notas

- Use `documentNumber` (DNI) ou `fullName`.
- `matricula` pode ser enviado junto com `documentNumber` ou `fullName` para refinar os registros provinciais.
- No modo sandbox, os DNIs de teste incluem `20123456` (Médico - Cardiología) e `28456789` (Médico - Pediatría).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/health-worker
```

- Parâmetros de consulta: `documentNumber`, `documentType`, `fullName`, `matricula`
