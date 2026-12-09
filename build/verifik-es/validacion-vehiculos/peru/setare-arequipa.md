# Perú - Permiso de Taxi SETARE Arequipa

> Valida si un vehículo cuenta con permiso de operación SETARE vigente para servicio de taxi en Arequipa, Perú mediante GET /v2/pe/vehiculo/setare-arequipa.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/setare-arequipa/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

Valida si un vehículo cuenta con permiso de operación **SETARE** para servicio de taxi en Arequipa, Perú a partir de su número de placa (**`plate`**). Retorna el indicador booleano de vigencia (`hasActivePermit`), el permiso más reciente (`latestPermit`) y el listado completo de autorizaciones registradas (`permits`) en registros municipales oficiales.

### Encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre  | Tipo   | Requerido | Descripción                                                                   | Ejemplo  |
| ------- | ------ | --------- | ----------------------------------------------------------------------------- | -------- |
| `plate` | string | Sí        | Número de placa a consultar (6 caracteres alfanuméricos, ej. `V3D236`).      | `V3D236` |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/setare-arequipa',
  params: { plate: 'V3D236' },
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
conn.request("GET", "/v2/pe/vehiculo/setare-arequipa?plate=V3D236", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/setare-arequipa?plate=V3D236")!,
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
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/setare-arequipa?plate=V3D236');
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
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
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
  "message": "Placa no encontrada"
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

- Envía `plate` sin espacios ni guiones (6 caracteres alfanuméricos).
- `hasActivePermit` es `true` cuando al menos un permiso registrado tiene estado activo (`Vigente`, `Activo` o `Habilitado`).
- En **modo sandbox**, `ABC10001` devuelve un permiso `Definitivo` activo (`Vigente`) y `ABC10002` devuelve un permiso `Transitorio` vencido (`Vencido`).
