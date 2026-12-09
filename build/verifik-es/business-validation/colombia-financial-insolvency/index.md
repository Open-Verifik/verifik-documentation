# Colombia — Concordatos y liquidaciones financieras

> Criba concordatos y liquidaciones de la Superintendencia Financiera. Una ausencia limpia es HTTP 200 con inConcordatoOrLiquidation en false.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia-financial-insolvency/

### Endpoint

**GET** `https://api.verifik.co/v2/co/superfinanciera/concordatos`

Un acierto incluye status, entityType e inConcordatoOrLiquidation en true. Una ausencia limpia mantiene HTTP 200 y la bandera en false.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT o número. Alias nit. Obligatorio sin nombre. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Nombre. Alias companyName y fullName. Obligatorio sin número. Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional: NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "860000001",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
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
  "message": "missing parameter"
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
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

La consulta de **insolvencia financiera** lee concordatos y liquidaciones de la Superintendencia Financiera. Envíe un NIT o un nombre. `inConcordatoOrLiquidation` es true solo si hay un proceso. Una sociedad sin proceso sigue siendo HTTP 200, con la bandera en false. Esta ruta no usa 404 para esa ausencia limpia.

## Qué devuelve la llamada

- `inConcordatoOrLiquidation`
- `status` y `entityType`
- `matches` vacío en una ausencia limpia

## Casos de uso

- Detenga el alta de una entidad financiera ya en liquidación.
- Guarde un cribado limpio como 200.
- Busque por NIT o razón social.

---

## Referencia de la API

### Notas

- Una ausencia limpia es HTTP 200 con `inConcordatoOrLiquidation` en false.
- Envíe un número o un nombre.
- No mapee ese 200 a 404.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "860000001"` | 200 con inConcordatoOrLiquidation en true si hay acierto. |
| Falta un valor obligatorio | Omit number and name | 409 si no envía ningún valor. |
| Valor desconocido | `documentNumber: "800000111"` | 200 con inConcordatoOrLiquidation en false. Una ausencia limpia no es 404. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

- Query params: `documentNumber`, `businessName`, `documentType`
