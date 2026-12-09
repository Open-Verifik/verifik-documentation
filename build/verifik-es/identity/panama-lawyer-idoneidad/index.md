# Panamá — Idoneidad de abogado

> Verifica el número de idoneidad de un abogado en Panamá.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/panama-lawyer-idoneidad/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/lawyer/idoneidad`

Un acierto incluye el nombre, el número de idoneidad y el estado. Un número desconocido es 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | `string` | Conditional | — | Número de idoneidad del abogado, de 1 a 10 dígitos. Alias: licenseNumber. Uno de los dos es obligatorio. Example: `12345`. |
| `issueDate` | `string` | No | — | Fecha de expedición opcional en DD-MM-YYYY. Example: `01-02-2010`. |

### Example Query

```json
{
  "idoneidad": "12345",
  "issueDate": "01-02-2010"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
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
  "message": "idoneidad or licenseNumber is required."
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

La consulta de **idoneidad de abogado** lee el certificado del foro panameño por número. Envíe `idoneidad` o el alias `licenseNumber` con 1 a 10 dígitos. `issueDate` opcional usa `DD-MM-YYYY`. Sin número es 409 `MissingParameter`.

## Qué devuelve la llamada

- Número de idoneidad y nombre
- `status`

## Casos de uso

- Confirme un abogado antes de un escrito.
- Cruce la fecha de expedición si la tiene.
- Rechace una idoneidad no numérica.

---

## Referencia de la API

### Notas

- Envíe `idoneidad` o `licenseNumber`.
- Solo dígitos, de 1 a 10.
- Los números desconocidos son 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `idoneidad: "12345"` | 200 con el registro del abogado. |
| Falta un valor obligatorio | Omit `idoneidad` and `licenseNumber` | 409 MissingParameter. |
| Valor desconocido | `idoneidad: "999999"` | 404 NotFound si el número es desconocido. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

- Query params: `idoneidad`, `issueDate`
