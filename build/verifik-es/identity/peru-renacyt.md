# Perú — Grados SUNEDU y RENACYT de CONCYTEC

> Verifica grados universitarios peruanos y el registro de investigadores RENACYT de CONCYTEC.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/peru-renacyt/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/education/renacyt`

Un acierto puede incluir el grado, el código RENACYT y el ORCID. Sin fila es 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | `es` | DNI u otro número. Alias: dni. documentType por defecto es DNI. También CE, PASAPORTE, PTP. Example: `12345678`. |
| `codigoRegistro` | `string` | Conditional | — | Código de registro RENACYT. Basta por sí solo. Example: `REN-100`. |
| `orcid` | `string` | Conditional | — | ORCID, de 10 a 30 caracteres. Basta por sí solo. Example: `0000-0002-1825-0097`. |
| `fullName` | `string` | Conditional | — | Nombre del investigador. Basta por sí solo. Example: `LUCIA QUISPE`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "12345678",
  "codigoRegistro": "REN-100",
  "orcid": "0000-0002-1825-0097",
  "fullName": "LUCIA QUISPE"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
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
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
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

La consulta **RENACYT** lee grados SUNEDU y el registro de investigadores de CONCYTEC. Envíe al menos uno de `documentNumber` (alias `dni`), `codigoRegistro`, `orcid` o `fullName`. Si envía un número, `documentType` por defecto es `DNI`.

## Qué devuelve la llamada

- Campos de grado e investigador
- `codigoRegistro` y `orcid` si existen
- `fullName` y `documentNumber`

## Casos de uso

- Confirme un investigador antes de una beca.
- Cruce un ORCID con un DNI.
- Lea el código RENACYT para un expediente de contratación.

---

## Referencia de la API

### Notas

- Envíe un documento, un código RENACYT, un ORCID o un nombre.
- Los números de documento usan por defecto el tipo `DNI`.
- Sin fila en el registro es 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentType: "DNI"`, `documentNumber: "12345678"` | 200 con campos de grado o investigador. |
| Falta un valor obligatorio | Omit every search value | 409 MissingParameter. |
| Valor desconocido | `documentNumber: "00000000"` | 404 NotFound si ni SUNEDU ni RENACYT tienen fila. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pe/education/renacyt
```

- Query params: `documentNumber`, `codigoRegistro`, `orcid`, `fullName`
