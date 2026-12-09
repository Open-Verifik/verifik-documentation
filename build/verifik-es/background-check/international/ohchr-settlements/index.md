# Empresas vinculadas a asentamientos en Cisjordania según el ACNUDH

> Consulte si una persona u organización figura en Empresas vinculadas a asentamientos en Cisjordania según el ACNUDH, lista publicada por la Oficina del Alto Comisionado de las Naciones Unidas para los Derechos Humanos.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/ohchr-settlements/

### Endpoint

**GET** `https://api.verifik.co/v2/ohchr-settlements`

Una respuesta correcta devuelve data.fullName, data.firstName y data.lastName cuando el registro de origen separa el nombre, data.documentNumber si usted lo envió, data.foundInOhchrSettlements y data.details. Si hay coincidencia, details incluye el nombre de la empresa, la autoridad, el motivo de exclusión, el estado y las fechas perti…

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
    "foundInOhchrSettlements": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "OHCHR Companies Linked to Settlements in the West Bank",
      "sourceList": "ohchr-settlements",
      "authority": "the Office of the United Nations High Commissioner for Human Rights",
      "ground": "Exclusion",
      "status": "Excluded",
      "fromDate": "2024-01-01"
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
    "foundInOhchrSettlements": false,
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

Consulte si una persona u organización figura en **Empresas vinculadas a asentamientos en Cisjordania según el ACNUDH**. La Oficina del Alto Comisionado de las Naciones Unidas para los Derechos Humanos publica esta lista para las Naciones Unidas.

El ACNUDH publica una base de datos de empresas involucradas en actividades especificadas vinculadas a asentamientos en el Territorio Palestino Ocupado. Una coincidencia significa que el nombre consultado aparece en esa base.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInOhchrSettlements` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre de la empresa, la autoridad, el motivo de exclusión, el estado y las fechas pertinentes. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Casos de uso

- **Cribado de exclusiones:** Compruebe si una empresa está excluida, en observación o restringida en esta lista.
- **Inversión y cadena de suministro:** Use el resultado antes de una tenencia, un mandato o un contrato.
- **Registro:** Conserve la respuesta certificada en el expediente de inversión o de proveedor.

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInOhchrSettlements` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ohchr-settlements
```

- Query params: `fullName`, `documentNumber`
