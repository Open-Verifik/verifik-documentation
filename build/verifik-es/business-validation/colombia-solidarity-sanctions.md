# Colombia — Sanciones del sector solidario

> Lee sanciones de Supersolidaria para una cooperativa o persona. Una ausencia limpia es HTTP 200 con isSanctioned en false.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia-solidarity-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersolidaria/sanciones`

Un acierto incluye sanctionsCount y matches. Una ausencia limpia es HTTP 200 con isSanctioned en false.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT o número. Alias nit. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Nombre. Alias companyName y fullName. Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional: NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "900555111",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
    "matches": []
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

La consulta de **sanciones solidarias** lee el boletín de sancionados de Supersolidaria. Envíe un número o un nombre. `isSanctioned` es true solo si hay una sanción. Una ausencia limpia es HTTP 200 con `isSanctioned` en false, `sanctionsCount` 0 y estado `SIN SANCIONES REGISTRADAS`. Esta ruta no responde 404 por esa ausencia.

## Qué devuelve la llamada

- `isSanctioned` y `sanctionsCount`
- `status`
- `matches`

## Casos de uso

- Criba una cooperativa antes de financiarla.
- Registre un cheque limpio como 200.
- Busque por NIT o por el nombre sancionado.

---

## Referencia de la API

### Notas

- Una ausencia limpia es HTTP 200 con `isSanctioned` en false.
- Envíe al menos un valor de búsqueda.
- No mapee ese 200 a 404.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "900555111"` | 200 con isSanctioned en true si hay acierto. |
| Falta un valor obligatorio | Omit number and name | 409 si no hay valor de búsqueda. |
| Valor desconocido | `documentNumber: "800000111"` | 200 con isSanctioned en false. La ausencia limpia no es 404. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

- Query params: `documentNumber`, `businessName`, `documentType`
