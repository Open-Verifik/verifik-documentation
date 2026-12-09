# Perú - Información de Vehículo (v3)

> Consulta detalles de vehículos peruanos por placa mediante GET /v3/pe/vehiculo/placa, incluyendo identificadores y ficha técnica con dimensiones del vehículo cuando esté disponible.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/informacion-vehiculo-v3/

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

El servicio v3 de Información de Vehículos Peruanos devuelve los datos registrados para una placa (**`plate`**): marca, modelo, año, seriales de motor y chasis, estado, propietarios cuando estén disponibles y ficha técnica estructurada (`technicalSheet` con `engine`, `performance` y `dimensions` como largo, ancho, alto, distancia entre ejes, peso, tanque de combustible, puertas y ocupantes).

### Encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre  | Tipo   | Requerido | Descripción                                                 | Ejemplo  |
| ------- | ------ | --------- | ----------------------------------------------------------- | -------- |
| `plate` | string | Sí        | Número de placa del vehículo a consultar, sin espacios ni puntos. | `ABC123` |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v3/pe/vehiculo/placa',
  params: { plate: 'ABC123' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <tu_token>',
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

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
conn.request("GET", "/v3/pe/vehiculo/placa?plate=ABC123", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v3/pe/vehiculo/placa?plate=ABC123")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <tu_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v3/pe/vehiculo/placa?plate=ABC123');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <tu_token>');
$response = $request->send();
echo $response->getBody();
```

### Respuesta

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": ["SANDBOX OWNER"],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "length": "4630 mm",
        "width": "1780 mm",
        "height": "1435 mm",
        "wheelbase": "2700 mm",
        "curbWeight": "1280 kg",
        "fuelTank": "50 l",
        "doors": "4",
        "occupants": "5"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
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

### Notas

- `technicalSheet` (incluidos los campos de `dimensions` como `length`, `width`, `height`, `wheelbase`, `curbWeight`, `fuelTank`, `doors` y `occupants`) puede retornar `null` o completarse parcialmente cuando no hay coincidencia exacta de ficha técnica para el modelo/año del vehículo.
- En **modo sandbox**, placas como `ABC10001`–`ABC10010` devuelven perfiles de vehículo de ejemplo estables.
