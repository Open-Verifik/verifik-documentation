# Prohibiciones de viaje consolidadas de la UE

> Consulte si una persona u organización figura en Prohibiciones de viaje consolidadas de la UE, lista publicada por el Consejo de la Unión Europea.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/eu-travel-bans/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-travel-bans`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInEuTravelBans y data.details. Si hay coincidencia, details incluye el nombre listado, el programa de restricción, la autoridad que lo emite y las observaciones. E…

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
    "foundInEuTravelBans": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "EU Consolidated Travel Bans",
      "sourceList": "eu-travel-bans",
      "program": "EU Consolidated Travel Bans",
      "authority": "the Council of the European Union",
      "restriction": "Visa restriction",
      "remarks": "Sample visa-restriction payload."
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
    "foundInEuTravelBans": false,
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

Consulte si una persona u organización figura en **Prohibiciones de viaje consolidadas de la UE**. El Consejo de la Unión Europea publica esta lista para la Unión Europea.

La lista consolidada de prohibiciones de viaje nombra a las personas a las que las decisiones del Consejo prohíben entrar o transitar por la Unión Europea.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInEuTravelBans` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre listado, el programa de restricción, la autoridad que lo emite y las observaciones. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado de viajes y visas:** Consulte a una persona frente a esta lista publicada de restricciones de visa.
- **Programas de sanciones:** Use el resultado cuando un programa de cumplimiento menciona prohibiciones de visa.
- **Registro:** Guarde la respuesta certificada junto con los demás resultados de cribado.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInEuTravelBans` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/eu-travel-bans
```

- Query params: `fullName`, `documentNumber`
