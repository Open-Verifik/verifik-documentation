# Pico y Placa

> Servicio de restricción pico y placa de Bogotá
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/colombia/verifik-pico-y-placa-for-bogota/

### Endpoint

**GET** `https://api.verifik.co/v2/co/vehiculo/pico-y-placa`

Este servicio proporciona información en tiempo real sobre el horario de Pico y Placa para vehículos registrados en Bogotá, Colombia. Pico y Placa es una política de restricción de tráfico que limita la circulación de vehículos basándose en el último dígito de la placa de matrícula. La API recupera información sobre cualquier excepción…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa del vehículo a consultar. Example: `ABC123`. |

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
    "placa": "ABC123",
    "causalExcepcion": "Discapacidad - Documento #: 12345678",
    "activoDesde": "16-06-2022 07:00:28 PM",
    "estado": "ACTIVO",
    "detalles": {
      "informaciónDeLaExcepcion": [
        "Tipo Excepción: Discapacidad",
        "Descripción: vehiculos de personas con discapacidad.Automotores que transporten o sean conducidos por personas con discapacidad permanente, cuya condición motora, sensorial o mental limite su movilidad, siempre y cuando cumplan las normas establecidas.",
        "Fecha Registro: 16-06-2022 05:25:29 PM"
      ],
      "observaciones": [
        "Información validada ante en RUNT. "
      ],
      "informaciónDeLaPersonaEnCondicionDeDiscapacidad": [
        "Nombres: MATEO VERIFIK",
        "No. Documento: 1112345678"
      ],
      "informaciónDelvehiculo": [
        "Placa: EHO820",
        "ACTIVO"
      ]
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 10:55 AM"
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
  "message": "missing plate"
}
```

### Notas

- Este servicio solo funciona para vehículos registrados en Bogotá.
- Las restricciones de Pico y Placa se basan en el último dígito de la placa de matrícula.
- Pueden aplicar excepciones para vehículos con permisos especiales (discapacidad, emergencia, etc.).
- El estado "ACTIVO" indica que la excepción está actualmente válida.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/vehiculo/pico-y-placa
```

- Query params: `plate`
