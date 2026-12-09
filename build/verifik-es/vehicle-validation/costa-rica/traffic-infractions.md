# Costa Rica — Infracciones de tránsito

> Lee boletas COSEVI por una placa de Costa Rica de 3 a 6 caracteres.
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/costa-rica/traffic-infractions/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/traffic-infractions`

Un acierto incluye plate, totalRecords e infractions con serie, número, fecha, estado, autoridad y montos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa, de 3 a 6 caracteres, sin espacios. Una placa ausente o de largo incorrecto responde con código 409:invalid_params. Example: `123456`. |

### Example Query

```json
{
  "plate": "123456"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "plate": "123456",
    "totalRecords": "1",
    "infractions": [
      {
        "series": "1996",
        "number": "12052",
        "plate": "123456",
        "status": "CANCELADA",
        "totalAmount": "2000.00"
      }
    ]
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
  "code": "409:invalid_params",
  "message": "\"plate\" length must be at least 3 characters long"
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

La consulta de **infracciones de tránsito de Costa Rica** lee boletas COSEVI de una placa. `plate` es obligatoria y debe tener de 3 a 6 caracteres. Un fallo de validación responde HTTP 409 con código `409:invalid_params`, no `MissingParameter`. Una placa sin boletas es 404 `NotFound`.

## Qué devuelve la llamada

- `plate` y `totalRecords`
- `infractions[]` con estado y montos

## Casos de uso

- Revise boletas antes de matricular un vehículo.
- Rechace una placa que no tenga de 3 a 6 caracteres.
- Lea el monto total de cada boleta.

---

## Referencia de la API

### Notas

- `plate` debe tener de 3 a 6 caracteres.
- Las placas inválidas responden con código `409:invalid_params`.
- Sin boletas para esa placa es 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `plate: "123456"` | 200 con infracciones. |
| Falta un valor obligatorio | Omit `plate` | 409 con código `409:invalid_params`. |
| Valor desconocido | `plate: "ABC"` | 404 NotFound si COSEVI no tiene boleta. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cr/traffic-infractions
```

- Query params: `plate`
