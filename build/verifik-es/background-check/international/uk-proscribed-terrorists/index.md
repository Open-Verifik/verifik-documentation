# Grupos u organizaciones terroristas proscritos del Reino Unido

> Consulte si una persona u organización figura en Grupos u organizaciones terroristas proscritos del Reino Unido, lista publicada por el Ministerio del Interior del Reino Unido.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/uk-proscribed-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/uk-proscribed-terrorists`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInUkProscribedTerrorists y data.details. Si hay coincidencia, details incluye el nombre designado, la autoridad, la fecha de designación, los alias cuando la fuent…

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
    "foundInUkProscribedTerrorists": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "UK Proscribed Terrorist Groups or Organizations",
      "sourceList": "uk-proscribed-terrorists",
      "authority": "the UK Home Office",
      "designationDate": "2024-01-01",
      "aliases": [
        "SAMPLE ALIAS"
      ],
      "remarks": "Sample designation payload."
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
    "foundInUkProscribedTerrorists": false,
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

Consulte si una persona u organización figura en **Grupos u organizaciones terroristas proscritos del Reino Unido**. El Ministerio del Interior del Reino Unido publica esta lista para el Reino Unido.

El Ministerio del Interior publica organizaciones proscritas conforme a la legislación antiterrorista del Reino Unido. Pertenecer a una organización proscrita o apoyarla son delitos.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInUkProscribedTerrorists` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre designado, la autoridad, la fecha de designación, los alias cuando la fuente los aporta y las observaciones. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado de designaciones terroristas:** Consulte partes frente a esta lista publicada de designaciones.
- **Controles CFT:** Use el resultado en el filtrado de pagos y en revisiones de financiación del terrorismo.
- **Escalamiento:** Envíe una coincidencia a revisión de cumplimiento antes de continuar.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInUkProscribedTerrorists` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/uk-proscribed-terrorists
```

- Query params: `fullName`, `documentNumber`
