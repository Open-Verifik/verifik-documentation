# Perú - Seguro de Vehículo

> El servicio de información de seguros de vehículos peruanos proporciona información sobre el estado del seguro de un vehículo en Perú. Retorna detalles incluyendo el nombre de la compañía de seguros, fechas de inicio y fin de la póliza, número de placa del vehículo, número de póliza, tipo de uso, clase de vehículo y estado de la póliza.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/peru/seguro-de-vehiculos-en-peru/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/soat`

Este servicio proporciona información sobre el estado del seguro de un vehículo en Perú. Retorna detalles incluyendo el nombre de la compañía de seguros, fechas de inicio y fin de la póliza, número de placa del vehículo, número de póliza, tipo de uso, clase de vehículo y estado de la póliza.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número de placa a consultar, sin espacios ni puntos. Example: `ABC123`. |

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
    "plate": "ABC123",
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
    "message": "Certified by Verifik.co"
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
  "message": "missing plate\n"
}
```

## Casos de Uso

- **Verificación de SOAT**: Validar el estado actual del seguro obligatorio de accidentes de tránsito
- **Servicios de Seguros**: Verificar pólizas activas y fechas de vencimiento
- **Control de Tránsito**: Validar cumplimiento del seguro obligatorio
- **Empresas de Transporte**: Verificar seguros de flotas vehiculares
- **Verificación de Cumplimiento**: Confirmar vigencia de pólizas de seguros

## Características

- ✅ Consulta por número de placa
- ✅ Información completa de la póliza SOAT
- ✅ Nombre de la compañía aseguradora
- ✅ Fechas de inicio y fin de vigencia
- ✅ Estado de la póliza (VIGENTE/NO VIGENTE)
- ✅ Código único de póliza
- ✅ Código SBS de la aseguradora
- ✅ Fecha de control policial
- ✅ Respuesta certificada por Verifik.co

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Query params: `plate`
