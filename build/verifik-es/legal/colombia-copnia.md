# Colombia — COPNIA matrículas profesionales por documento

> Consulta matrículas profesionales del COPNIA (Consejo Profesional Nacional de Ingeniería) por cédula mediante GET /v2/co/copnia.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-copnia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/copnia`

Envía documentType y documentNumber como parámetros de consulta. El manejador devuelve la persona y un arreglo licenses. Los campos de detalle (licenseStatus, licenseType, resolutionDate, resolutionNumber) se hidratan para un máximo de 10 matrículas; las filas adicionales conservan solo datos de lista (licenseNumber y profession).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Uno de CC, CE, PA, PEP, PE, PPT, TI, NIT. |
| `documentNumber` | `string` | Yes | — | Número de documento sin espacios ni signos (mínimo 5 caracteres). Example: `80176161`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80176161"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "HENRY",
      "ANDRES",
      "CASTANEDA",
      "ACOSTA"
    ],
    "documentNumber": "80176161",
    "documentType": "CC",
    "firstName": "HENRY ANDRES",
    "fullName": "HENRY ANDRES CASTANEDA ACOSTA",
    "lastName": "CASTANEDA ACOSTA",
    "licenses": [
      {
        "licenseNumber": "091132-0839078 CNDC",
        "licenseStatus": "VIGENTE",
        "licenseType": "MATRICULA PROFESIONAL",
        "profession": "INGENIERIA DE SOFTWARE",
        "resolutionDate": "2026-07-27",
        "resolutionNumber": "RN2026NALA032094"
      }
    ]
  },
  "signature": {
    "dateTime": "September 15, 2026 9:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "documentType must be one of [CC, CE, PA, PEP, PE, PPT, TI, NIT]"
}
```

Verifik consulta **COPNIA** (*Consejo Profesional Nacional de Ingeniería*) con **`documentType`** y **`documentNumber`**. La fuente en vivo es el portal de Certificado de Vigencia de COPNIA. Úsalo para **contratación**, **habilitación** y **cumplimiento** de profesionales de ingeniería en Colombia.

## Qué devuelve la API

- Campos de **identidad**: `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName`, `arrayName`
- **`licenses[]`** — matrículas profesionales asociadas a esa persona
- Cada matrícula puede incluir **`licenseNumber`**, **`licenseStatus`**, **`licenseType`**, **`profession`**, **`resolutionDate`**, **`resolutionNumber`**
- Respuesta **firmada** por Verifik

## Características

- Tipos aceptados: **CC**, **CE**, **PA**, **PEP**, **PE**, **PPT**, **TI**, **NIT**
- Solo **GET** con parámetros de consulta
- **Sandbox** devuelve un payload con la forma COPNIA para documentos de prueba
- Respuestas **firmadas** y facturadas como feature híbrido `apiRequest`

## Casos de uso

- **Contratación** y habilitación de ingenieros
- **Cumplimiento** antes de adjudicar contratos
- **Onboarding** cuando se exige matrícula COPNIA

### Notas

- Ejemplo sandbox: **`CC` / `80176161`**. La matrícula sandbox es **`091132-0839078 CNDC`**.
- Como máximo se hidratan **10** matrículas. Las filas extra conservan `licenseNumber` y `profession`. Si falla el detalle, la fila de lista se mantiene.
- Una falla de sesión o de la fuente puede devolver **`409`** con `timeout_data_source`.
- Trata la respuesta como **dato personal sensible** y cumple habeas data.
- Para consultar una matrícula por número, usa [COPNIA por matrícula](/verifik-es/legal/colombia-copnia-license).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/copnia
```

- Query params: `documentType`, `documentNumber`
