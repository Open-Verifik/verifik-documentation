# Exclusiones legislativas especiales de EE. UU.

> Consulte si una persona u organización figura en Exclusiones legislativas especiales de EE. UU., lista publicada por el Sistema de Gestión de Adjudicaciones (SAM).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/sam-special-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/sam-special-exclusions`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInSamSpecialExclusions y data.details. Si hay coincidencia, details incluye la parte excluida, el tipo de exclusión, la agencia y las fechas de vigencia. El objeto…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre legal completo de la persona o razón social de la organización. Obligatorio si no envía documentNumber. Example: `SAMPLE DESIGNATED NAME`. |
| `documentNumber` | `string` | Conditional | — | Número de identificación o de registro societario, sin espacios. Obligatorio si no envía fullName. Example: `A1234567`. |

### Example Query

```json
{
  "fullName": "SAMPLE DESIGNATED NAME",
  "documentNumber": "A1234567"
}
```

### Sample Responses

#### 200 (Coincidencia)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInSamSpecialExclusions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US Special Legislative Exclusions",
      "sourceList": "sam-special-exclusions",
      "exclusionType": "Ineligible",
      "agency": "the System for Award Management",
      "activeDate": "2024-01-01",
      "terminationDate": "2027-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInSamSpecialExclusions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetros faltantes)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

Consulte si una persona u organización figura en **Exclusiones legislativas especiales de EE. UU.**. El Sistema de Gestión de Adjudicaciones (SAM) publica esta lista para Estados Unidos.

Las exclusiones legislativas especiales identifican partes excluidas de adjudicaciones federales por una ley específica, y no por una suspensión o inhabilitación ordinaria de compras.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInSamSpecialExclusions` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye la parte excluida, el tipo de exclusión, la agencia y las fechas de vigencia. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado de adjudicación:** Consulte un oferente o beneficiario antes de una adjudicación o un pago federal.
- **Estado de exclusión:** Lea el tipo de exclusión y las fechas devueltas para la parte consultada.
- **Registro:** Conserve la respuesta certificada en el expediente de adjudicación.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInSamSpecialExclusions` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/sam-special-exclusions
```

- Query params: `fullName`, `documentNumber`
