# Colombia — Cédula con datos extendidos (CC)

> Verificación de CC con campos extendidos mediante GET /v2/co/cedula/extra.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

La misma integración está disponible como POST con cuerpo JSON con los mismos campos. En GET usa parámetros de query como abajo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser CC. |
| `documentNumber` | `string` | Yes | — | Número de CC sin espacios ni puntuación. Example: `123456789`. |
| `date` | `string` | Yes | — | Fecha de expedición del documento en DD/MM/AAAA. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "expeditionDate": "2022-05-10T00:00:00.000Z",
    "expeditionPlace": {
      "municipio": "BOGOTA D.C.",
      "departamento": "BOGOTA"
    },
    "dateOfBirth": "1999-05-07T00:00:00.000Z",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "dateTime": "August 23, 2022 11:42 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Falla de fuente / Parámetros)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (Falla de fuente / Parámetros) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

Consulta el producto en [API KYC Colombia](https://verifik.co/api-kyc-colombia/).

Verifik devuelve **datos extendidos** de la **Cédula de Ciudadanía (CC)** emparejando **número** y **fecha de expedición** con fuentes oficiales. Suele incluir **nombre**, **expedición**, **fecha y lugar**, **fecha de nacimiento**, **género** y **estado vital** cuando la fuente los provee.

Los datos son **sensibles**; úsalos solo donde la ley y tu política lo permitan.

## Qué devuelve la API

- **Identidad** (partes del nombre, tipo y número de documento)
- **Expedición** (fecha y lugar coherentes con la consulta)
- **Campos personales** como **fecha de nacimiento**, **género** y **estado vital** cuando existan
- Respuesta **firmada**; puede haber **caché**

## Características

- Solo **`CC`** en la capa de validación
- **`date`** = **fecha de expedición** en **`DD/MM/AAAA`**

## Casos de uso

- **KYC** de mayor rigor con datos demográficos
- **Antifraude** cuando se conoce la fecha de expedición

### Notas

- **`date`** es la **fecha de expedición del documento**, no la de nacimiento.
- **Semántica 404 vs 409**: El código **404** se reserva estrictamente para confirmaciones de documento inexistente o fecha discordante. Caídas o timeouts de la Registraduría devuelven **409 `Endpoint_out_of_service`** sin cobro de créditos.
- Formato de fecha incorrecto → devuelve **409 `MissingParameter`**.
- **`GET`** y **`POST`** comparten el mismo manejador.
- Puede tratarse de **datos personales sensibles**; cumple la normativa colombiana de privacidad.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
