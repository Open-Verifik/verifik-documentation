# Información de Vehículo

> Servicio de información de vehículos chilenos
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/chile/informacion-vehiculo/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle`

Verifica información de un vehículo registrado en Chile por placa (chasis, motor, marca, modelo, año, color, multas y propietario).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Formato actual BB-CC-12 (enviar como BBCC12, cuatro letras + dos dígitos, sin espacios ni puntos). |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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

Este endpoint de API te permite verificar la información de un vehículo registrado en Chile proporcionando su número de placa de matrícula. La respuesta incluye detalles como el número de chasis, número de motor, fabricante, modelo, año, color y cualquier multa pendiente asociada con el vehículo. Además, la API también proporciona información sobre el propietario del vehículo, tipo y origen, cuando esté disponible.

Referencia rápida del endpoint

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle
```
