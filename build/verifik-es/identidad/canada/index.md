# Verificación de Licencias de Conducir en Canadá

> Valida licencias de conducir canadienses con la API KYC de Verifik. Conecta con fuentes oficiales y verifica datos de licencias en segundos.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/canada/

La API de Verificación de Licencias de Conducir de Verifik te ayuda a autenticar licencias de conducir canadienses usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la validez de licencias de conducir emitidas en Ontario.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Número de Licencia de Conducir**: Verifica la autenticidad de números de licencias de conducir.
-   **Estado de la Licencia**: Confirma si la licencia está actualmente válida.

Al verificar estos detalles, puedes tener la certeza de que la licencia de conducir es auténtica y válida, reduciendo significativamente el riesgo de fraude.

Los servicios de validación de identidad canadiense incluyen verificación de licencias de conducir para Ontario. Este servicio te permite verificar la autenticidad y validez de las licencias de conducir emitidas en Ontario.

## Provincias Soportadas

| Provincia | Endpoint | Descripción |
|----------|----------|-------------|
| **Ontario** | `/v2/ca/ontario/driver-license` | Verificar licencias de conducir de Ontario con número de documento |

## Licencia de Conducir de Ontario

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

El servicio de Licencia de Conducir de Ontario te permite obtener rápidamente información esencial sobre una licencia de conducir emitida en la provincia de Ontario, Canadá. Al proporcionar el número de documento, puedes acceder a detalles como el estado de la licencia y el número de verificación asociado.

Usa este servicio para validar y verificar la autenticidad de las licencias de conducir de Ontario de manera eficiente. Ya sea que necesites confirmar la validez de una licencia de conducir para fines de identificación o regulatorios, este servicio proporciona información precisa y actualizada de la licencia.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Name | Type | Required | Description | Example |
| ---- | ---- | -------- | ----------- | ------- |
| `documentNumber` | string | **Sí** | Licencia de conducir a consultar, todos los datos deben ingresarse exactamente como se encuentran en este documento. | `S123456789123456` |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ca/ontario/driver-license',
  params: {
    documentNumber: 'S123456789123456'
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
import requests

url = "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456"

payload = {}
headers = {}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456")!,timeoutInterval: Double.infinity)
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

## Ejemplos de Respuesta

#### 200 - Ontario

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing documentNumber\n"
}
```

## Casos de Uso Comunes

-   **Fintech y Banca**: Verifica licencias de conducir al instante durante la apertura de cuentas o solicitudes de crédito.
-   **Rideshare y Delivery**: Autentica conductores antes de que se activen en tu plataforma.
-   **Recursos Humanos y Reclutamiento**: Valida credenciales de conductores como parte de tu proceso de contratación.
-   **Seguros y Automotriz**: Confirma la validez de licencias de conducir antes de emitir pólizas o procesar reclamos.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con el sistema oficial de licencias de Ontario para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios Clave

-   **Cumplimiento Automatizado**: Agiliza tus verificaciones para prevenir fraudes sin agregar fricción a tus usuarios.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para onboarding digital en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente de registros oficiales provinciales.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina y América del Norte.
Nuestras APIs automatizan procesos de KYC, KYB, AML y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina, Brasil, Canadá y más allá.
