# Argentina - Información Vehicular

> Verificar información de vehículos argentinos usando placa de matrícula
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/vehicle`

El servicio de información de vehículos argentinos proporciona información detallada sobre vehículos registrados en Argentina usando su número de placa de matrícula. Este servicio devuelve datos completos del vehículo incluyendo marca, modelo, año, especificaciones del motor y detalles de registro.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Formato Mercosur AA-123-BB (envíe AA123BB, sin espacios ni puntos). |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "HERMANN",
    "codeRegistrySectional": "2097",
    "isPlateMercosur": "true",
    "model": "FURGON",
    "plate": "AA123BB",
    "recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
    "registrationDenomination": "CAPITAL FEDERAL N° 097",
    "registrationLocality": "CABA",
    "registrationProvince": "",
    "type": "MOTOVEHICULO",
    "version": "S.FP.3E.98 2+1",
    "year": "2021"
  },
  "signature": {
    "dateTime": "October 10, 2025 6:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2SJOD"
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

### Servicios relacionados de vehículos en Argentina

- [Argentina Vehículo v3](/verifik-es/validacion-vehiculos/argentina/vehicle-v3) devuelve identificadores del vehículo, estado de póliza activa y datos de ficha técnica cuando estén disponibles.
- [Buenos Aires - Infracciones de Tránsito](/verifik-es/validacion-vehiculos/argentina/buenos-aires-traffic-infractions) consulta registros de infracciones de tránsito por placa.
- [Buenos Aires - Inspección Técnica](/verifik-es/validacion-vehiculos/argentina/buenos-aires-technical-inspection) consulta el historial de inspección técnica VTV por placa.
- [Argentina RTO](/verifik-es/validacion-vehiculos/argentina/rto) consulta registros de inspección RTO por placa.

## Casos de Uso

-   **Verificación de Seguros**: Verificar detalles del vehículo para fines de seguros
-   **Concesionarios de Autos**: Validar información del vehículo antes de la compra
-   **Gestión de Flotas**: Rastrear información de vehículos de la empresa
-   **Aplicación de la Ley**: Verificar registro y propiedad del vehículo
-   **Debida Diligencia**: Verificar información del vehículo para transacciones

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Query params: `plate`
