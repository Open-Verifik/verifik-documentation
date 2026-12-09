# SIMIT - Multas

> Servicio de comparendos y multas SIMIT
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/multas-simit/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendos`

El Servicio de Comparendos proporciona información detallada sobre comparendos asociados con un vehículo específico en Colombia. Al ingresar el número de placa de matrícula del vehículo, los usuarios pueden acceder a detalles completos sobre cada comparendo, incluyendo su estado, fecha, ubicación y el tipo de violación de tráfico.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetros válidos: CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | Número de documento a consultar, sin espacios ni puntos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "comparendos": [
      {
        "tipovehiculo": "AUTOMOVIL",
        "estadoComparendo": "Pendiente",
        "fechaComparendo": "2016/02/23",
        "fotodeteccion": false,
        "NúmeroComparendo": "2561200100015264662173",
        "placavehiculo": "AAA123",
        "secretariaComparendo": "Ricaurte",
        "total": 344730,
        "idOrganismoTransito": "25612123",
        "codigoInfraccion": "C35",
        "descripcionInfraccion": "No realizar la revisión técnico-mecánica en el plazo legal establecido o cuando el vehiculo no se encuentre en adecuadas condiciones técnico-mecánicas o de emisión de gases, aun cuando porte los certificados correspondientes.",
        "direccionComparendo": "CARRERA 9 CON CALLE 10 AGUA DE DIOS",
        "infractorComparendo": "CAR BER",
        "serviciovehiculo": "Particular"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 13, 2023 6:17 AM"
  }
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
  "message": "missing documentType. missing documentNumber"
}
```

### Notas

- SIMIT es el Sistema Integrado de Violaciones de Tráfico de Colombia.
- "Comparendo" es el término en español para comparendo de tráfico.
- Las multas se proporcionan en Pesos Colombianos (COP).
- El estado "Pendiente" indica que el comparendo está pendiente de pago.
- Las violaciones por detección fotográfica se marcan con `fotodeteccion: true`.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendos
```

- Query params: `documentType`, `documentNumber`
