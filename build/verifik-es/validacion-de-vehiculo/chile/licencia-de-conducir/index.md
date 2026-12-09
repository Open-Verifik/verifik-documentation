# Licencia de Conducir

> Servicio de licencia de conducir chilena
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/chile/licencia-de-conducir/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license`

Recupera información detallada sobre una licencia de conducir chilena (RUT, dirección, clase, municipio, fechas de control y restricciones).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Licencia a consultar, sin espacios ni puntos. Example: `12345678`. |

### Example Query

```json
{
  "documentNumber": "12345678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Este servicio te permite recuperar información detallada sobre una licencia de conducir chilena usando el número de licencia como parámetro de consulta. Puedes obtener información como el RUT (número único de identificación tributaria), dirección, clase de licencia, fechas de control y más. Proporciona datos esenciales relacionados con la licencia de conducir en un formato estructurado.

Referencia rápida del endpoint

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```
