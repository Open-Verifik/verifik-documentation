# Colombia — Matrícula de administración de empresas (CPAE)

> Consulta la tarjeta profesional de administración de empresas en el CPAE por número de identidad.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-cpae-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cpae`

La respuesta incluye fullName, profession, entity, status, isRegistered e isActive. Un número desconocido es 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de identidad colombiano, de 5 a 15 caracteres. documentType puede ser CC, CE, TI, PEP o PPT. Example: `80123456`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "52987654"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52987654",
    "fullName": "CARLOS RUIZ",
    "profession": "ADMINISTRACION DE EMPRESAS",
    "entity": "CONSEJO PROFESIONAL DE ADMINISTRACION DE EMPRESAS (CPAE)",
    "status": "VIGENTE",
    "isRegistered": true,
    "isActive": true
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

La consulta de **matrícula CPAE** lee el Consejo Profesional de Administración de Empresas. `documentNumber` es obligatorio. `documentType` opcional acepta `CC`, `CE`, `TI`, `PEP` o `PPT`. Un acierto devuelve el nombre, la profesión y si la tarjeta está registrada y activa.

## Qué devuelve la llamada

- `fullName` y `profession`
- `entity` — CPAE
- `status`, `isRegistered` e `isActive`

## Casos de uso

- Revise la tarjeta de administración al contratar.
- Confirme que la tarjeta sigue activa.
- Guarde el texto de profesión del CPAE en el expediente KYC.

---

## Referencia de la API

### Notas

- `documentNumber` es obligatorio.
- El CPAE responde 404 si el número no tiene tarjeta profesional.
- No envíe un nombre en lugar del número de documento.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "52987654"` | 200 con profesión y bandera activa. |
| Falta un valor obligatorio | Omit `documentNumber` | 409 MissingParameter. |
| Valor desconocido | `documentNumber: "000000000"` | 404 NotFound si el CPAE no tiene tarjeta. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cpae
```

- Query params: `documentNumber`
