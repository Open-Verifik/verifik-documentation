# 🇧🇴 Bolivia - Información de Vehículos

> Servicio de validación de vehículos bolivianos para recuperar información de vehículos por placa de matrícula
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

Consulta un vehículo en Bolivia por plate (placa de matrícula). Devuelve detalles del vehículo y del registro para verificación y cumplimiento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa de matrícula del vehículo a consultar. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

El Servicio de Información de Vehículos en Bolivia te permite recuperar detalles precisos sobre un vehículo registrado en el país. Al proporcionar el número de placa de matrícula, el servicio devuelve información como el número de póliza del vehículo, marca, clase (ej. motocicleta de trabajo), ubicación de registro, tipo de servicio (ej. particular) y modelo.

## Características

- **Recuperación de Información de Vehículos**: Obtener detalles completos de vehículos del registro vehicular boliviano
- **Validación de Placa de Matrícula**: Verificar placas de matrícula de vehículos registradas en Bolivia
- **Información de Póliza**: Recuperar números de póliza de seguro del vehículo
- **Clasificación de Vehículos**: Obtener información detallada de clase de vehículo (ej. motocicleta de trabajo)
- **Ubicación de Registro**: Acceder a detalles de ubicación de registro del vehículo
- **Tipo de Servicio**: Determinar si el vehículo es particular, comercial u otro tipo de servicio
- **Marca y Modelo**: Obtener información del fabricante y modelo del vehículo
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información vehicular actual y actualizada
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Query params: `plate`
