# 🇨🇷 Costa Rica - Información de Vehículos

> Consulta vehicular por placa: GET /v2/cr/vehicle con plate obligatorio; devuelve titular, datos técnicos e historiales cuando la fuente los expone.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/costa-rica/

Este servicio devuelve información detallada de un vehículo inscrito en Costa Rica mediante su **placa de matrícula**. Suele incluir titular actual, datos técnicos del vehículo, **infracciones** e **historial de propietarios** cuando la fuente los provee.

Útil para flotas, seguros y cumplimiento.

## Referencia de API

### Endpoint

```
https://api.verifik.co/v2/cr/vehicle
```

Envía una solicitud GET con el parámetro de consulta **`plate`** (sin espacios ni signos de puntuación). Una respuesta exitosa incluye datos estructurados del vehículo y del titular cuando están disponibles.

### Encabezados

| Nombre          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| ---- | ---- | -------- | ----------- | ------- |
| `plate` | string | **Sí** | Placa a consultar sin espacios ni puntos. | `AA123BA` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cr/vehicle", {
  params: { plate: "AA123BA" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ''
headers = {}
conn.request("GET", "/v2/cr/vehicle?plate=AA123BA", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cr/vehicle?plate=AA123BA');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cr/vehicle?plate=AA123BA")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### Respuesta

#### 200

```json
{
  "data": {
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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

## Características

- **Recuperación de Información de Vehículos**: Obtener detalles completos de vehículos del registro vehicular costarricense
- **Validación de Placa de Matrícula**: Verificar placas de matrícula de vehículos registradas en Costa Rica
- **Información del Propietario Actual**: Recuperar detalles del propietario actual del vehículo
- **Especificaciones del Vehículo**: Obtener cilindrada del motor, valor fiscal, peso, capacidad, potencia y tracción
- **Historial de Infracciones**: Acceder al historial completo de violaciones de tránsito e infracciones
- **Historial de Propietarios**: Ver lista cronológica de todos los propietarios anteriores del vehículo
- **Autoridad Judicial**: Obtener información sobre autoridades judiciales que manejan infracciones
- **Información de Multas**: Acceder a números de multas y números de resumen para infracciones
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información vehicular actual y actualizada
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
- **Integración con Registro Costarricense**: Acceso directo a base de datos oficial de vehículos de Costa Rica
