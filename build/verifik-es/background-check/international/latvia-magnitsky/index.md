# Lista de sanciones de la ley Magnitsky de Letonia

> Consulte si una persona u organización figura en Lista de sanciones de la ley Magnitsky de Letonia, lista publicada por la República de Letonia.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/latvia-magnitsky/

### Endpoint

**GET** `https://api.verifik.co/v2/latvia-magnitsky`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInLatviaMagnitsky y data.details. Si hay coincidencia, details incluye el nombre listado, el tipo de entidad, el régimen o programa, las medidas, el país, los iden…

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
    "foundInLatviaMagnitsky": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Latvia Magnitsky Law Sanctions List",
      "sourceList": "latvia-magnitsky",
      "regime": "Latvia Magnitsky Law Sanctions List",
      "measures": [
        "Asset freeze"
      ],
      "country": "Latvia",
      "identifiers": [
        "SAMPLE-ID-001"
      ],
      "remarks": "Sample match payload for this sanctions list."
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
    "foundInLatviaMagnitsky": false,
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

Consulte si una persona u organización figura en **Lista de sanciones de la ley Magnitsky de Letonia**. La República de Letonia publica esta lista para Letonia.

La lista de sanciones Magnitsky de Letonia nombra personas designadas por graves abusos de derechos humanos o corrupción a gran escala conforme a la ley Magnitsky letona.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInLatviaMagnitsky` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre listado, el tipo de entidad, el régimen o programa, las medidas, el país, los identificadores y las observaciones. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado de sanciones:** Verifique clientes, contrapartes y beneficiarios antes del alta o de liberar un pago.
- **Revisiones ALA/CFT:** Deje constancia de la consulta frente a las medidas publicadas de esta jurisdicción.
- **Pista de auditoría:** Conserve la respuesta certificada en el expediente.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInLatviaMagnitsky` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/latvia-magnitsky
```

- Query params: `fullName`, `documentNumber`
