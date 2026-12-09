# LATAM — Score unificado de educación y licencia

> Puntúa grados y licencias profesionales de Colombia, Perú, Panamá, México o Chile. country es obligatorio más una identidad.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

La respuesta incluye educationScore de 0 a 100, educationTier, highestLevel, hasActiveLicense, hasSanctions y credentials.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | Obligatorio. CO, PE, PA, MX, CL, o el nombre en inglés COLOMBIA, PERU, PANAMA, MEXICO, CHILE. |
| `documentNumber` | `string` | Conditional | — | Se requiere una identidad: este número, licenseNumber, fullName, o firstName y lastName juntos. Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | Matrícula profesional. Cuenta como la identidad obligatoria. Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | Nombre completo. Cuenta como la identidad obligatoria. Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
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
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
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

El **score de educación** reúne grados universitarios y licencias profesionales en un puntaje para `CO`, `PE`, `PA`, `MX` o `CL` (se aceptan los nombres de país en inglés). `country` es obligatorio. También debe enviar una identidad: `documentNumber`, `licenseNumber`, `fullName`, o `firstName` y `lastName`. Un 409 trae `{ "validationError": "..." }`, no `MissingParameter`. Un país no soportado también es 409.

## Qué devuelve la llamada

- `educationScore` y `educationTier`
- `highestLevel` y `hasActiveLicense`
- `credentials` y `checkedSources`

## Casos de uso

- Ordene una contratación entre fuentes de grado y licencia.
- Exija un país antes de puntuar.
- Lea las sanciones como una baja del puntaje.

---

## Referencia de la API

### Notas

- `country` es obligatorio.
- El 409 usa `validationError`, no `MissingParameter`.
- Los países soportados son CO, PE, PA, MX y CL.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `country: "CO"`, `documentNumber: "80123456"` | 200 con educationScore y nivel. |
| Falta un valor obligatorio | Omit `country` | 409 `{ validationError }` si falta country o la identidad. |
| Valor desconocido | `country: "US"`, `documentNumber: "1"` | 409 si el código de país no está soportado. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Query params: `country`, `documentNumber`, `licenseNumber`, `fullName`
