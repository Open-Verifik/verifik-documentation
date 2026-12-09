# Colombia — Junta Central de Contadores (JCC) Sanciones Disciplinarias

> Consulta programática en tiempo real de sanciones disciplinarias, suspensiones y cancelaciones de matrícula profesional de contadores públicos en Colombia ante la Junta Central de Contadores.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/colombia-jcc-sanctions/

Verifik ofrece acceso automatizado y programático al registro oficial de sanciones disciplinarias de la **UAE Junta Central de Contadores (JCC)** de Colombia. Este organismo es el tribunal disciplinario y órgano de inspección y vigilancia de la profesión contable en Colombia (Leyes 43 de 1990 y 1314 de 2009).

Permite a entidades financieras, firmas de auditoría, departamentos de talento humano y oficiales de cumplimiento verificar al instante si un contador público, auditor o revisor fiscal registra **amonestaciones, multas, suspensiones o cancelaciones definitivas de la matrícula profesional**.

---

## Casos de Uso

- **Debida Diligencia SAGRILAFT / SARLAFT:** Verificación obligatoria de contadores, revisores fiscales y auditores externos previo a la firma de estados financieros y dictámenes.
- **Validación de Proveedores y Asesores:** Evaluación de antecedentes ético-disciplinarios en procesos de compras y contratación corporativa.
- **Contratación Laboral y Talento Humano:** Comprobación del estado disciplinario de candidatos a cargos de contabilidad, contraloría y finanzas.
- **Prevención de Fraude:** Detección oportuna de profesionales inhabilitados por faltas graves en el ejercicio de la fe pública contable.

---

### Endpoint

```http
GET https://api.verifik.co/v2/co/jcc
```

*Ruta alterna:* `GET https://api.verifik.co/v2/co/jcc/sanctions`

### Headers

| Nombre | Valor | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `Accept` | `application/json` | Sí | Formato de respuesta JSON |
| `Authorization` | `Bearer <token>` | Sí | Token JWT de autenticación en Verifik |

### Parameters

| Parámetro | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `documentType` | string | No | Tipo de documento de identidad: `CC` (predeterminado), `CE`, `NIT`. |
| `documentNumber` | string | **Sí** | Número de documento a consultar (cédula o NIT sin puntos ni guiones, ej. `14322443` o `75086330`). |

---

### Request

#### Node.js (JavaScript)

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/jcc",
  params: {
    documentType: "CC",
    documentNumber: "14322443",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(JSON.stringify(data, null, 2));
} catch (error) {
  console.error("Error al consultar JCC:", error.response?.data || error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/co/jcc"

headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>"
}

params = {
    "documentType": "CC",
    "documentNumber": "14322443"
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/jcc?documentType=CC&documentNumber=14322443" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

---

### Response

#### 200 (Con Sanción Disciplinaria)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "14322443",
    "fullName": "JUAN CARLOS PEREZ GOMEZ",
    "hasSanctions": true,
    "totalSanctions": 1,
    "sanctions": [
      {
        "sanctionType": "SUSPENSIÓN",
        "accountantName": "JUAN CARLOS PEREZ GOMEZ",
        "documentNumber": "14322443",
        "rawDocument": "14,322,443",
        "legalProcess": "2023-511",
        "resolution": "T-018-2026",
        "resolutionDate": "2026-03-26",
        "effectiveDate": "2026-09-30",
        "startDate": "2026-10-01",
        "months": 3,
        "endDate": "2027-01-01",
        "registrationDate": "2026-10-01"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin Sanciones / Registro Limpio)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1030584904",
    "fullName": null,
    "hasSanctions": false,
    "totalSanctions": 0,
    "sanctions": []
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Parámetros Inválidos)

```json
{
  "error": {
    "message": "Invalid document number. Please provide a valid document number.",
    "code": "INVALID_PARAMETERS"
  }
}
```

---

## Perfiles de Prueba Sandbox

En ambiente Sandbox (`sandbox.verifik.co` o modo sandbox activo), puedes utilizar los siguientes números de documento para validar las respuestas de forma determinista y sin consumo de créditos:

| Documento | Tipo | Comportamiento en Sandbox |
| :--- | :--- | :--- |
| `14322443` | `CC` | Retorna sanción disciplinaria activa (`hasSanctions: true`, suspensión temporal). |
| `75086330` | `CC` | Retorna sanción disciplinaria activa (`hasSanctions: true`). |
| `1030584904` | `CC` | Contador sin sanciones disciplinarias vigentes (`hasSanctions: false`, `totalSanctions: 0`). |
| `12345678` | `CC` | Registro limpio sin sanciones (`hasSanctions: false`). |
