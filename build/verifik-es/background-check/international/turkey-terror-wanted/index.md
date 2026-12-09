# Lista de terroristas buscados del Ministerio del Interior de Turquía

> Consulte si una persona u organización figura en Lista de terroristas buscados del Ministerio del Interior de Turquía, lista publicada por el Ministerio del Interior de Turquía.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/turkey-terror-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/turkey-terror-wanted`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInTurkeyTerrorWanted y data.details. Si hay coincidencia, details incluye el nombre listado, la autoridad que publica, el tipo de aviso y las observaciones. El obj…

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
    "foundInTurkeyTerrorWanted": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Türkiye Ministry of Interior Terrorist Wanted List",
      "sourceList": "turkey-terror-wanted",
      "agency": "the Ministry of Interior of Türkiye",
      "noticeType": "Wanted notice",
      "remarks": "Sample match payload for this wanted list."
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
    "foundInTurkeyTerrorWanted": false,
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

Consulte si una persona u organización figura en **Lista de terroristas buscados del Ministerio del Interior de Turquía**. El Ministerio del Interior de Turquía publica esta lista para Turquía.

El Ministerio del Interior de Turquía publica la lista de terroristas buscados. Una coincidencia significa que el nombre consultado aparece en esa lista pública.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInTurkeyTerrorWanted` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre listado, la autoridad que publica, el tipo de aviso y las observaciones. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado policial:** Compruebe si un sujeto figura como buscado por esta autoridad.
- **Debida diligencia reforzada:** Revise un nombre que coincida con un aviso público de búsqueda antes de continuar.
- **Expediente:** Guarde la respuesta certificada con el archivo de cribado.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInTurkeyTerrorWanted` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/turkey-terror-wanted
```

- Query params: `fullName`, `documentNumber`
