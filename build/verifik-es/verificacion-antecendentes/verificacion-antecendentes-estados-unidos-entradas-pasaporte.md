# Estados Unidos - Pasaporte y entradas/salidas a EE. UU.

> Consulta de historial de viajes relacionado con pasaporte e ingresos/salidas a Estados Unidos
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-estados-unidos-entradas-pasaporte/

Utiliza este endpoint para solicitar **historial de viajes a EE. UU.** vinculado al pasaporte (entradas y salidas) en flujos de cumplimiento y screening. Proporciona los datos del viajero y del pasaporte como parámetros de consulta.

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/passport/us/entries
```

Envía `firstName`, `lastName`, `dateOfBirth`, `passportNumber` y `passportCountry` como parámetros de consulta. El formato de fecha debe seguir el contrato de tu integración (por ejemplo `YYYY-MM-DD` o `dd/mm/yyyy`).

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Name | Type | Required | Description |
| ---- | ---- | -------- | ----------- |
| `firstName` | string | **Sí** | Nombre del viajero según el pasaporte. |
| `lastName` | string | **Sí** | Apellido del viajero según el pasaporte. |
| `dateOfBirth` | string | **Sí** | Fecha de nacimiento (formato según contrato del proyecto). |
| `passportNumber` | string | **Sí** | Número de pasaporte. |
| `passportCountry` | string | **Sí** | País emisor del pasaporte (código ISO o nombre, según integración). |

### Solicitud

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/passport/us/entries",
  params: {
    firstName: "JUAN",
    lastName: "PÉREZ",
    dateOfBirth: "1990-01-15",
    passportNumber: "P12345678",
    passportCountry: "CO",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client
import urllib.parse

params = urllib.parse.urlencode({
    "firstName": "JUAN",
    "lastName": "PÉREZ",
    "dateOfBirth": "1990-01-15",
    "passportNumber": "P12345678",
    "passportCountry": "CO",
})
conn = http.client.HTTPSConnection("api.verifik.co")
conn.request("GET", f"/v2/passport/us/entries?{params}", "", {})
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

### Respuesta

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EJEMPLO"
}
```

### Notas

- La **disponibilidad** de este producto puede estar restringida; confirma con tu equipo de cuenta antes de producción.
- Los **formatos de campo** (especialmente `dateOfBirth`) deben seguir el contrato de tu integración Verifik.
