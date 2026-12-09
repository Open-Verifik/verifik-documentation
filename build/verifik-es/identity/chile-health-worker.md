# Chile — Verificación de Prestadores Individuales de Salud y Médicos (SIS / RNPI)

> Consulta y valida médicos cirujanos, dentistas, enfermeros, matronas y tecnólogos médicos en Chile por RUT o nombre completo ante el Registro Nacional de Prestadores Individuales de Salud (RNPI) de la Superintendencia de Salud.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/chile-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/health-worker`

*(También disponible mediante el alias https://api.verifik.co/v2/cl/medical-professional)*

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | RUT del profesional de salud (ej. 4738039-1 o 12443604-4). Obligatorio si se omite fullName. |
| `documentNumber` | `string` | Conditional | — | Sinónimo de rut. Example: `4738039-1`. |
| `documentType` | `string` | No | — | Tipo de documento: RUT (predeterminado). |
| `fullName` | `string` | Conditional | — | Nombre completo del profesional (mínimo 3 caracteres). Obligatorio si se omite el RUT. |
| `force` | `boolean` | No | — | Omite el caché reciente y fuerza una consulta en tiempo real. |

### Example Query

```json
{
  "documentNumber": "4738039-1",
  "documentType": "RUT"
}
```

### Sample Responses

#### 200 (Éxito)

```json
{
  "data": {
    "rut": "4738039-1",
    "documentType": "RUT",
    "documentNumber": "4738039-1",
    "fullName": "HERNANDEZ PARRA HECTOR",
    "profession": "MÉDICO CIRUJANO",
    "specialty": "CIRUGÍA GENERAL",
    "region": "BIOBÍO",
    "city": "CHILLÁN",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "rut": "4738039-1",
        "fullName": "HERNANDEZ PARRA HECTOR",
        "profession": "MÉDICO CIRUJANO",
        "specialty": "CIRUGÍA GENERAL",
        "category": "CONVENIO MÉDICOS",
        "entity": "RED NACIONAL DE PRESTADORES DE SALUD",
        "region": "BIOBÍO",
        "city": "CHILLÁN",
        "address": "CONSTITUCIÓN 664 OF. 214",
        "phone": "42-221469",
        "status": "ACTIVO",
        "source": "Datos.gob.cl / Registro Nacional de Prestadores de Salud"
      }
    ],
    "checkedSources": [
      "DATOS_GOB_CL_PRESTADORES_SALUD",
      "SUPERSALUD_RNPI_CHILE",
      "SERVICIOS_DE_SALUD_CHILE"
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
  "message": "Se requiere rut (documentNumber) o fullName."
}
```

Permite consultar y acreditar la habilitación profesional de médicos cirujanos, cirujanos dentistas, enfermeros, matronas, tecnólogos médicos y especialistas en salud en la República de Chile por **RUT (`documentNumber` o `rut`)** o por **Nombre Completo (`fullName`)**.

La verificación consulta el **Registro Nacional de Prestadores Individuales de Salud (RNPI)** administrado por la **Superintendencia de Salud (SIS)**, certificando el título profesional, especialidades acreditadas, entidad emisora y estado de habilitación para el ejercicio de la profesión médica.

- **Acreditación Profesional Oficial:** Valida títulos emitidos por universidades chilenas o revalidados ante la Universidad de Chile.
- **Especialidades Médicas Certificadas:** Confirma especialidades médicas y subespecialidades inscritas y certificadas (CONACEM / CONACEO).
- **Cumplimiento y Telemedicina:** Indispensable para clínicas, centros médicos, plataformas de salud digital y aseguradoras (FONASA / ISAPRE).

---

## Referencia de API

### Notas

- Envíe `rut` o `fullName` en cada consulta.
- El RUT se acepta con o sin puntos y guión (ej. `4.738.039-1` o `4738039-1`).
- En modo Sandbox, los identificadores de prueba incluyen `4738039-1` (Médico Cirujano - Cirugía General) y `12443604-4` (Médico Cirujano - Traumatología).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/health-worker
```

- Query params: `rut`, `documentNumber`, `documentType`, `fullName`, `force`
