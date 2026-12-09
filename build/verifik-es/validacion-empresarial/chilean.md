# 🇨🇱 Chile - Validación Empresarial

> Consulta empresas chilenas por RUT: razón social, actividad económica y rubros desde fuentes oficiales para KYB y due diligence.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/chilean/

Este servicio te permite recuperar información sobre una empresa en Chile proporcionando su tipo de documento y número. La respuesta del servicio contendrá el nombre de la empresa, su categoría comercial, subcategoría y actividad. Además, este servicio te proporcionará una lista de servicios para los cuales la empresa está autorizada a trabajar.

### Endpoint

```
GET https://api.verifik.co/v2/cl/company
```

Consulta empresas chilenas por RUT: razón social, actividad, rubros y líneas de negocio autorizadas desde registros oficiales para KYB y due diligence de proveedores.

### Encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| ---- | ---- | -------- | ----------- | ------- |
| `documentType` | string | **Sí** | Tipo de documento. Parámetro permitido: RUT. | `RUT` |
| `documentNumber` | string | **Sí** | RUT de la empresa que quieres consultar, ingresa este parámetro con puntos y guiones según lo establecido por la documentación nativa. | `33516727409` |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/company',
  params: {
    documentType: 'RUT',
    documentNumber: '212957739'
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
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
conn.request("GET", "/v2/cl/company?documentType=RUT&documentNumber=212957739", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=212957739');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <tu_token>');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=212957739")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <tu_token>", forHTTPHeaderField: "Authorization")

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
    "activities": "Contribuyente presenta Inicio de Actividades: SI",
    "currentEconomicActivities": [
      {
        "activity": "ELABORACION DE PRODUCTOS DE PANADERIA Y PASTELERIA",
        "code": "107100",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      },
      {
        "activity": "VENTA AL POR MENOR DE ALIMENTOS EN COMERCIOS ESPECIALIZADOS (ALMACENES",
        "code": "472101",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      }
    ],
    "documentNumber": "76409396",
    "documentType": "RUT",
    "fullRUT": "76409396-8",
    "name": "PANADERIA R&M SPA",
    "stampedDocuments": [],
    "startDate": "05-09-2014"
  },
  "signature": {
    "dateTime": "September 4, 2023 3:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "azbnj"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No existe contribuyente asociado a la CUIT ingresada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

#### 409 - Validation

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

## Características

- **Recuperación de Información Empresarial**: Obtener datos completos de empresas del registro empresarial chileno
- **Validación de RUT**: Verificar números RUT (Rol Único Tributario) de empresas chilenas
- **Actividades Económicas**: Recuperar actividades económicas detalladas y categorías comerciales
- **Autorización Empresarial**: Obtener lista de servicios para los cuales la empresa está autorizada
- **Historial de Actividades**: Acceder a actividades económicas históricas con fechas y códigos
- **Estado IVA**: Verificar si la empresa afecta IVA para cada actividad
- **Información de Fecha de Inicio**: Obtener fecha de inicio de la empresa y estado de iniciación de actividades
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información empresarial actual y actualizada
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
