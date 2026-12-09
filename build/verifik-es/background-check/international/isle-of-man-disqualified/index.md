# Directores inhabilitados de la FSA de la Isla de Man

> Consulte si una persona u organización figura en Directores inhabilitados de la FSA de la Isla de Man, lista publicada por la Autoridad de Servicios Financieros de la Isla de Man.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/isle-of-man-disqualified/

### Endpoint

**GET** `https://api.verifik.co/v2/isle-of-man-disqualified`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInIsleOfManDisqualified y data.details. Si hay coincidencia, details incluye el nombre de la persona, la autoridad, el estado de inhabilitación y las fechas pertin…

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
    "foundInIsleOfManDisqualified": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Isle of Man FSA Disqualified Directors",
      "sourceList": "isle-of-man-disqualified",
      "authority": "the Isle of Man Financial Services Authority",
      "status": "Disqualified",
      "fromDate": "2024-01-01",
      "toDate": "2029-01-01"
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
    "foundInIsleOfManDisqualified": false,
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

Consulte si una persona u organización figura en **Directores inhabilitados de la FSA de la Isla de Man**. La Autoridad de Servicios Financieros de la Isla de Man publica esta lista para la Isla de Man.

La Autoridad de Servicios Financieros de la Isla de Man publica directores inhabilitados para actuar como director o para ocupar un cargo regulado.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInIsleOfManDisqualified` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre de la persona, la autoridad, el estado de inhabilitación y las fechas pertinentes. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado de directores:** Consulte un director o administrador frente a este registro de inhabilitaciones.
- **Alta societaria:** Use el resultado antes de un nombramiento al órgano de administración o de constituir una sociedad.
- **Registro:** Conserve la respuesta certificada en el expediente societario.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInIsleOfManDisqualified` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/isle-of-man-disqualified
```

- Query params: `fullName`, `documentNumber`
