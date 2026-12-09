# Ecuador — Lugar de votación

> Lee el recinto CNE de una cédula ecuatoriana de 10 dígitos con documentType CCEC.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/ecuador/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/votacion`

Los campos incluyen fullName, province, canton, parish y pollingTable. Una cédula desconocida es 404 NotFound. Un dígito malo es 409 InvalidDocumentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser CCEC. |
| `documentNumber` | `string` | Yes | — | Cédula ecuatoriana de 10 dígitos, con el dígito verificador. La provincia debe ser 01–24 o 30. Un número malo responde 409 InvalidDocumentNumber. Example: `1700000019`. |

### Example Query

```json
{
  "documentType": "CCEC",
  "documentNumber": "1700000019"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "1700000019",
    "fullName": "MARIA ELENA LOPEZ",
    "province": "PICHINCHA",
    "canton": "QUITO",
    "parish": "INAQUITO",
    "pollingTable": "1"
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
  "message": "\"documentType\" is required"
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

La consulta de **lugar de votación de Ecuador** lee el padrón del CNE. `documentType` debe ser `CCEC` y `documentNumber` debe ser una cédula de 10 dígitos cuya provincia sea 01–24 o 30 y cuyo dígito verificador sea válido. La respuesta incluye el nombre más provincia, cantón, parroquia y junta (`pollingTable`).

## Qué devuelve la llamada

- `province`, `canton` y `parish`
- `pollingTable` — la junta
- `fullName`

## Casos de uso

- Muestre al votante su recinto.
- Rechace una cédula cuyo dígito falla.
- Guarde la junta con el expediente de identidad.

---

## Referencia de la API

### Notas

- `documentType` debe ser `CCEC`.
- La cédula tiene 10 dígitos con provincia y dígito válidos.
- Los números desconocidos son 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentType: "CCEC"`, `documentNumber: "1700000019"` | 200 con provincia, cantón, parroquia y junta. |
| Falta un valor obligatorio | Omit `documentType` | 409 MissingParameter. |
| Valor desconocido | `documentNumber: "1700000092"` | 404 NotFound si el padrón no tiene fila. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ec/votacion
```

- Query params: `documentType`, `documentNumber`
