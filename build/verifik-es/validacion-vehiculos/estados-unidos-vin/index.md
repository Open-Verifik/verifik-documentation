# 🇺🇸 Estados Unidos - Vehículo por VIN

> Validación de vehículos en EE. UU. por VIN de 17 caracteres (decodificación NHTSA)
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/estados-unidos-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle-by-vin`

Decodifica por VIN con el parámetro vin (exactamente 17 caracteres).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | VIN de 17 caracteres (letras y números, sin espacios). Example: `1G3AK47A7CM535209`. |

### Example Query

```json
{
  "vin": "1G3AK47A7CM535209"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "make": "OLDSMOBILE",
    "model": "Cutlass",
    "modelYear": "1982",
    "vehicleType": "PASSENGER CAR",
    "vin": "1G3AK47A7CM535209"
  },
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "KFOFL"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Este servicio decodifica un **VIN de 17 caracteres** para vehículos del mercado estadounidense y devuelve atributos estructurados (marca, modelo, año, motor, clase de carrocería y campos relacionados) a partir de datos tipo NHTSA VPIC.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle-by-vin
```

- Query params: `vin`
