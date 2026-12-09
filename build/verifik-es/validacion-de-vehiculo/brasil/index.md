# Información de vehículos

> Verificar información de vehículos brasileños usando placa de matrícula
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/brasil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/vehicle`

El servicio de información de vehículos brasileños te permite verificar la autenticidad de la información de vehículos brasileños proporcionando el número de placa de matrícula del vehículo. El servicio devuelve información detallada sobre el vehículo, incluyendo su marca, modelo, año de fabricación, motor, transmisión, tipo de combust…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Placa a consultar, sin espacios ni puntos. Example: `ABC0123`. |

### Example Query

```json
{
  "plate": "ITU7764"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "bodyType": "Sedan",
    "brand": "FIAT",
    "chassis": "9BD197134D3048111",
    "color": "VERMELHA",
    "country": "Brasil",
    "denatranWarning": "",
    "doors": "4",
    "engine": "1.4",
    "factory": "Betim - MG",
    "fipeCodes": [
      "001381-1"
    ],
    "fuelType": "Flexivel Alcool/Gasolina/GNV",
    "irregularitiesCount": 0,
    "irregularityCode": "",
    "manufacturer": "FIAT",
    "model": "Grand Siena TetraFuel 1.4 Flex GNV 4P",
    "modelYear": "2013",
    "plate": "ITU7764",
    "transmission": "Manual",
    "vehicle": "Grand Siena",
    "version": "TetraFuel",
    "yearOfManufacture": "2012"
  },
  "signature": {
    "dateTime": "October 10, 2025 6:57 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7ZNJG"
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

## Casos de Uso

-   **Verificación de Seguros**: Verificar detalles del vehículo para fines de seguros
-   **Concesionarios de Autos**: Validar información del vehículo antes de la compra
-   **Gestión de Flotas**: Rastrear información de vehículos de la empresa
-   **Aplicación de la Ley**: Verificar registro y propiedad del vehículo
-   **Debida Diligencia**: Verificar información del vehículo para transacciones

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/br/vehicle
```

- Query params: `plate`
