# Colombia — Matrícula de ingeniería química (CPIQ)

> Consulta la matrícula de ingeniería química en el CPIQ por número de documento o de matrícula. Un nombre solo se rechaza.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-chemical-engineering-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cpiq`

Una coincidencia incluye fullName, licenseNumber, resolutionNumber, status, sanctionType, isRegistered y hasSanctions. Sin fila en el CPIQ es 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Número de identidad. Obligatorio si omite licenseNumber. Una solicitud solo con fullName responde 409. Example: `79876543`. |
| `licenseNumber` | `string` | Conditional | — | Número de matrícula profesional del CPIQ. Obligatorio si omite documentNumber. Example: `PQ-10293`. |

### Example Query

```json
{
  "documentNumber": "79876543",
  "licenseNumber": "PQ-10293"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "79876543",
    "fullName": "LUIS GOMEZ",
    "licenseNumber": "PQ-10293",
    "profession": "INGENIERIA QUIMICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "Either documentNumber or licenseNumber must be provided"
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

La consulta de **matrícula CPIQ** lee el Consejo Profesional de Ingeniería Química. Envíe `documentNumber` o `licenseNumber`. El módulo no busca por nombre: solo `fullName` responde HTTP 409 con `MissingParameter` y el mensaje `Either documentNumber or licenseNumber must be provided`. Un acierto incluye matrícula, resolución, estado y sanciones.

## Qué devuelve la llamada

- `licenseNumber` y `resolutionNumber`
- `status` e `isActive`
- `sanctionType` y `hasSanctions`

## Casos de uso

- Verifique un ingeniero químico por cédula o matrícula CPIQ.
- Rechace búsquedas solo por nombre antes de llegar al consejo.
- Lea fechas de sanción cuando el consejo las publica.

---

## Referencia de la API

### Notas

- `fullName` no es clave de búsqueda en esta ruta. Solo el nombre responde 409.
- Envíe `documentNumber` o `licenseNumber`.
- Una fila ausente en el CPIQ es HTTP 404.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "79876543"` | 200 con matrícula y campos de sanción. |
| Falta un valor obligatorio | `fullName: "LUIS GOMEZ"` only | 409 porque un nombre solo no se acepta. |
| Valor desconocido | `documentNumber: "000000000"` | 404 NotFound si el CPIQ no tiene fila. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cpiq
```

- Query params: `documentNumber`, `licenseNumber`
