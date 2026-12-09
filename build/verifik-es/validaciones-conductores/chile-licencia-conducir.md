# 🇨🇱 Chile - Licencia de Conducir

> Consulta licencia de conducir chilena por número: clase, restricciones, fechas de control, RUT y domicilio desde registros oficiales para flotas y cumplimiento.
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-conductores/chile-licencia-conducir/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license`

Consulta una licencia emitida en Santiago por documentNumber. Suele devolver RUT, clase, restricciones, fechas de control, comuna y dirección, según el registro—útil para flotas y RR.HH. donde importa la habilitación para conducir.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Cuerpo de 8 dígitos del RUN/licencia. Se eliminan puntos, comas, espacios y un dígito verificador opcional -K (12.345.678-K → 12345678). |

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

Este servicio consulta una licencia de conducir chilena por número (cuerpo del RUN). Hoy solo cubre **Municipalidad de Santiago** (`tramites.munistgo.cl`). Licencias de otras comunas (por ejemplo Ñuñoa) responden **404** aunque el número sea válido. Eso es cobertura, no una caída del servicio.

## Características

- **Validación de RUT**: Verificar números de identificación tributaria chilenos
- **Información de Clase de Licencia**: Obtener detalles de clase de licencia (A, B, C, etc.)
- **Fechas de Control**: Acceder a fechas de control de licencia y último control
- **Información del Conductor**: Recuperar nombres, direcciones y municipio del conductor
- **Restricciones de Licencia**: Obtener información sobre restricciones de conducción
- **Información de Procedimiento**: Acceder a detalles de procedimiento de licencia (duplicado, renovación, etc.)
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información actual y actualizada de licencias de conducir
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
- **Respuestas Estructuradas**: Respuestas JSON bien formateadas con verificación de firma
- **Portal municipal de Santiago**: Resuelve licencias emitidas por Municipalidad de Santiago; otras comunas responden 404

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

- Query params: `documentNumber`
