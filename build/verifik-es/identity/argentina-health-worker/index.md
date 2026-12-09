# Argentina — Verificación de Profesionales de la Salud y Médicos (SISA / REFEPS)

> Valida médicos, odontólogos, psicólogos, enfermeros y profesionales de la salud en Argentina en jurisdicciones nacionales y provinciales a través del Registro Federal de Profesionales de la Salud (REFEPS / SISA / Ministerio de Salud).
> Canonical docs: https://docs.verifik.co/verifik-es/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

*(También disponible mediante el alias https://api.verifik.co/v2/ar/cedula/medico-profesional)*

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI argentino del profesional (ej. 20123456 o 28456789). Obligatorio si se omite fullName. |
| `documentType` | `string` | No | — | Tipo de documento: DNI (predeterminado). |
| `fullName` | `string` | Conditional | — | Nombre completo del profesional de salud. Obligatorio si se omite el DNI. |
| `matricula` | `string` | No | — | Número de matrícula provincial o nacional (opcional para acotar búsqueda). |
| `force` | `boolean` | No | — | Omite el caché reciente y fuerza una consulta en tiempo real. |

### Example Query

```json
{
  "documentNumber": "20123456",
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 (Éxito)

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

#### 404 (No Encontrado)

```json
{
  "code": "NotFound",
  "message": "No se encontró registro del profesional de salud con los datos proporcionados."
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "Se requiere documentNumber (DNI) o fullName."
}
```

Permite consultar y validar el estado de habilitación profesional y matrículas de médicos, odontólogos, psicólogos, enfermeros y profesionales sanitarios en toda la República Argentina por **DNI (`documentNumber`)** o **Nombre Completo (`fullName`)**, con opción de filtrar por número de **matrícula (`matricula`)**.

La verificación consulta el **Registro Federal de Profesionales de la Salud (REFEPS)** integrado en el **Sistema de Información Sanitaria Argentino (SISA)** del **Ministerio de Salud de la Nación (MSAL)**, certificando matrículas nacionales o provinciales, títulos universitarios, especialidades y vigencia para el ejercicio profesional.

- **Cobertura Federal Consolidada:** Unifica datos de colegios profesionales y ministerios de salud de las 23 provincias y CABA.
- **Múltiples Disciplinas Sanitarias:** Médicos, cirujanos, odontólogos, psicólogos, farmacéuticos y enfermeros universitarios.
- **Especialidades Médicas Registradas:** Consulta especialidades clínicas y quirúrgicas certificadas y registradas ante la autoridad sanitaria.

---

## Referencia de API

### Notas

- Envíe `documentNumber` (DNI) o `fullName` en cada consulta.
- Se puede especificar opcionalmente `matricula` para validar o filtrar la matrícula profesional concreta.
- En modo Sandbox, los identificadores de prueba incluyen `20123456` (Médico - Cardiología) y `28456789` (Médico - Pediatría).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ar/health-worker
```

- Query params: `documentNumber`, `documentType`, `fullName`, `matricula`, `force`
