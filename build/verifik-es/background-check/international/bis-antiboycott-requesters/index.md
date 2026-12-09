# Lista de solicitantes de la Oficina de Cumplimiento Antiboicot de EE. UU.

> Consulte si una persona u organización figura en Lista de solicitantes de la Oficina de Cumplimiento Antiboicot de EE. UU., lista publicada por la Oficina de Industria y Seguridad (BIS).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/bis-antiboycott-requesters/

### Endpoint

**GET** `https://api.verifik.co/v2/bis-antiboycott-requesters`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInBisAntiboycottRequesters y data.details. Si hay coincidencia, details incluye el nombre de la parte, el supervisor, el tipo de actuación, la fecha y un resumen b…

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
    "foundInBisAntiboycottRequesters": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US Office of Antiboycott Compliance Requester List",
      "sourceList": "bis-antiboycott-requesters",
      "regulator": "the Bureau of Industry and Security",
      "actionType": "Enforcement action",
      "actionDate": "2024-06-15",
      "summary": "Sample match payload for this regulatory list."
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
    "foundInBisAntiboycottRequesters": false,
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

Consulte si una persona u organización figura en **Lista de solicitantes de la Oficina de Cumplimiento Antiboicot de EE. UU.**. La Oficina de Industria y Seguridad (BIS) publica esta lista para Estados Unidos.

La lista de solicitantes nombra a quienes se reporta que pidieron a una persona estadounidense apoyar un boicot extranjero no autorizado. Las normas antiboicot exigen reportar esas solicitudes y no cumplirlas.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInBisAntiboycottRequesters` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre de la parte, el supervisor, el tipo de actuación, la fecha y un resumen breve. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado supervisor:** Consulte firmas, directores y contrapartes frente a las actuaciones publicadas por este supervisor.
- **Debida diligencia financiera:** Use el resultado al dar de alta un corresponsal, intermediario o proveedor.
- **Evidencia de política:** Conserve la respuesta certificada cuando su procedimiento exige esta fuente.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInBisAntiboycottRequesters` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/bis-antiboycott-requesters
```

- Query params: `fullName`, `documentNumber`
