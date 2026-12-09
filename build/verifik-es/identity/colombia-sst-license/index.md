# Colombia — Licencia de seguridad y salud en el trabajo (SST)

> Lee licencias de seguridad y salud en el trabajo y carnés técnicos de Colombia por número de identidad.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-sst-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sst/licencia`

La respuesta incluye fullName, profession, totalLicenses y licenses. Sin licencia ni carné es 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de identidad colombiano, de 5 a 15 caracteres, para leer licencias SST y carnés técnicos. Example: `52111222`. |

### Example Query

```json
{
  "documentNumber": "52111222"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52111222",
    "fullName": "PEDRO DIAZ",
    "profession": "SEGURIDAD Y SALUD EN EL TRABAJO (SST)",
    "status": "VIGENTE",
    "isRegistered": true,
    "totalLicenses": 1
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

La consulta de **licencia SST** lee licencias de seguridad y salud en el trabajo y carnés de aplicador técnico para un número de identidad colombiano. `documentNumber` es obligatorio. Un acierto lista cada licencia con su tipo, resolución o número de carné y fecha.

## Qué devuelve la llamada

- `licenses[]` con `licenseType`, resolución o número de carné y `issueDate`
- `totalLicenses`
- `status` e `isRegistered`

## Casos de uso

- Revise la licencia SST antes de que un contratista entre a la obra.
- Vea la licencia de persona natural y el carné técnico.
- Guarde el número de resolución en el expediente del proveedor.

---

## Referencia de la API

### Notas

- `documentNumber` es obligatorio.
- Una identidad sin licencia SST ni carné técnico es HTTP 404.
- `documentType` opcional acepta `CC`, `CE`, `TI`, `PEP` o `PPT`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "52111222"` | 200 con una o más licencias. |
| Falta un valor obligatorio | Omit `documentNumber` | 409 MissingParameter. |
| Valor desconocido | `documentNumber: "000000000"` | 404 NotFound si ninguna fuente tiene fila. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/sst/licencia
```

- Query params: `documentNumber`
