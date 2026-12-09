# 🇵🇾 Paraguay - Información de Vehículos

> Servicio de validación de vehículos paraguayos para recuperar información integral de vehículos por placa de matrícula
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/paraguay/

Este servicio proporciona información detallada sobre un vehículo en Paraguay usando su número de placa de matrícula. La respuesta incluye detalles del vehículo como la marca, chasis, tipo, año, número de ejes, el nombre del propietario, el tipo de servicio, el estado actual del vehículo y el número de placa de matrícula.

Esta información es útil para varios propósitos, incluyendo verificación de vehículos, verificaciones de propiedad y monitoreo de cumplimiento.

### Endpoint

```
GET https://api.verifik.co/v2/py/vehicle
```

Consulta un vehículo en Paraguay por **`plate`** (placa de matrícula). Devuelve detalles del vehículo y del propietario para **verificación** y **cumplimiento**.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `plate` | string | Sí | Número de placa a consultar. |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/py/vehicle',
  params: {
    plate: 'ABC123'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
  }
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
payload = ''
headers = {}
conn.request("GET", "/v2/py/vehicle?plate=ABC123", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/py/vehicle?plate=ABC123');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/py/vehicle?plate=ABC123")!,timeoutInterval: Double.infinity)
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
    "axles": "3",
    "brand": "MERCEDES BENZ",
    "chassis": "9BM958207GB012345",
    "owner": "CI086-COOPERATIVA CHORTITZER LTDA.",
    "plate": "ABC123",
    "service": "CARGA NACIONAL",
    "situation": "VENCIDA",
    "type": "CAMION CISTERNA",
    "year": "2023"
  },
  "signature": {
    "dateTime": "June 24, 2024 7:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "Z4ALR"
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

- **Recuperación de Información de Vehículos**: Obtener detalles completos de vehículos del registro vehicular paraguayo
- **Validación de Placa de Matrícula**: Verificar placas de matrícula de vehículos registradas en Paraguay
- **Especificaciones del Vehículo**: Acceder a especificaciones detalladas del vehículo incluyendo:
  - Información de marca y fabricante
  - Número de chasis para identificación del vehículo
  - Tipo y clasificación del vehículo
  - Año de fabricación y detalles del modelo
  - Número de ejes para configuración del vehículo
- **Información de Propiedad**: Recuperar detalles del propietario actual del vehículo
- **Clasificación de Tipo de Servicio**: Obtener información sobre el tipo de servicio del vehículo (ej. CARGA NACIONAL)
- **Monitoreo de Estado del Vehículo**: Acceder a la situación y estado actual del vehículo
- **Verificación de Cumplimiento**: Verificar cumplimiento y estado de registro del vehículo
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información vehicular actual y actualizada
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
- **Integración con Registro Paraguayo**: Acceso directo a base de datos oficial de vehículos de Paraguay
- **Clasificación de Tipo de Vehículo**: Soporte para varios tipos de vehículos incluyendo camiones, cisternas y vehículos comerciales
- **Verificación de Propiedad**: Verificar propiedad del vehículo para propósitos legales y comerciales
