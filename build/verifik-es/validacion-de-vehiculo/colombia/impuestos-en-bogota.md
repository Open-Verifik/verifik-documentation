# Impuestos en Bogotá

> Servicio de impuestos de vehículos de Bogotá
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/colombia/impuestos-en-bogota/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/tax`

Este servicio proporciona información sobre las obligaciones tributarias de un vehículo registrado en Bogotá. Necesitas proporcionar el tipo y número de documento del propietario, junto con la placa de matrícula del vehículo. La respuesta incluye detalles del vehículo y el estado de las obligaciones tributarias para años fiscales espec…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar, sin espacios ni puntos. Example: `ABC123`. |
| `documentNumber` | `string` | Yes | — | Número de documento a consultar, sin espacios ni puntos. Example: `123456789`. |
| `documentType` | `string` | Yes | — | Tipo de documento. Permitidos: CC, NIT. |

### Example Query

```json
{
  "plate": "ABC123",
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "details": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "obligation": {
      "vehicle": [
        {
          "brand": "MAZDA",
          "form": "2020003010100010240",
          "linea": "050365",
          "model": "2021",
          "obligation": "1.080.000",
          "obligationStatus": "Moroso",
          "plate": "ABC123",
          "reference": "0000020034588543",
          "taxableYear": "2020",
          "totalToPay": "1.080.000"
        }
      ]
    },
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:59 PM"
  },
  "id": "5P20N"
}
```

#### 400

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

- Usa `CC` para cédula de ciudadanía colombiana o `NIT` para número de identificación tributaria.
- Si `obligationStatus` es "Moroso", hay impuestos pendientes que necesitan ser pagados.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/tax
```

- Query params: `plate`, `documentNumber`, `documentType`
