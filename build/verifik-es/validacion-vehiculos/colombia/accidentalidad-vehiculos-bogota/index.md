# Accidentalidad de Vehículos

> Servicio de historial de accidentes de vehículos de Bogotá
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/accidentalidad-vehiculos-bogota/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/accidentality`

Este servicio proporciona información detallada sobre el historial de accidentes de un vehículo registrado en Bogotá, Colombia. La respuesta incluye un array de accidentes con fechas, números de formulario y niveles de gravedad.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar, sin espacios ni puntos. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "accident": [
      {
        "date": "VIERNES, 20 FEBRERO 2015 00:00",
        "form": "A1689",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "LUNES, 10 FEBRERO 2014 00:00",
        "form": "A1428611",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "SÁBADO, 9 MARZO 2013 00:00",
        "form": "A1247163",
        "seriousness": "SOLO DAÑOS"
      }
    ],
    "plate": "TSP331"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:58 PM"
  },
  "id": "3C9YY"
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
  "message": "missing plate"
}
```

### Notas

- La gravedad del accidente "SOLO DAÑOS" indica solo daños materiales (sin lesiones).
- El campo `form` contiene el número oficial del reporte de accidente para referencia.
- Las fechas se proporcionan en formato español con día de la semana y fecha completa.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/accidentality
```

- Query params: `plate`
