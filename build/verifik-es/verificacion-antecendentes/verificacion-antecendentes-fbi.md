# Verificación de Antecedentes FBI

> El servicio de verificación de antecedentes del FBI permite a los desarrolladores verificar si una persona o documento aparece en la base de datos del FBI. Al proporcionar el tipo de documento y número de documento, o el nombre completo, los usuarios pueden recuperar información sobre el individuo, incluyendo su nombre completo, primer nombre y apellido, si se encuentra una coincidencia.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-fbi/

## Referencia de API

### Endpoint

```
https://api.verifik.co/v2/fbi
```

El servicio de verificación de antecedentes del FBI permite a los desarrolladores verificar si una persona o documento aparece en la base de datos del FBI. Al proporcionar el tipo de documento y número de documento, o el nombre completo, los usuarios pueden recuperar información sobre el individuo, incluyendo su nombre completo, primer nombre y apellido, si se encuentra una coincidencia.

**Nota:** Las fechas (fecha de nacimiento o fecha de expedición) deben ir en formato dd/mm/yyyy.

Este servicio es ideal para verificar la autenticidad de documentos y realizar verificaciones detalladas de identidad como parte de procesos de cumplimiento, seguridad o regulatorios.

### Casos de Uso

- **Verificación de Identidad:** Asegurar que los documentos presentados por individuos sean válidos y consistentes con los registros del FBI.
- **Cumplimiento:** Cumplir con los requisitos regulatorios mediante la realización de verificaciones exhaustivas de antecedentes en individuos involucrados en transacciones sensibles.
- **Prevención de Fraude:** Proteger su negocio verificando las identidades de los individuos antes de establecer relaciones o procesar operaciones críticas.

### Headers

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

#### Consulta por Documento

| Nombre           | Tipo   | Requerido | Descripción                                              |
| ---------------- | ------ | --------- | -------------------------------------------------------- |
| `documentType`   | string | No        | El tipo de documento que desea solicitar.                |
| `documentNumber` | string | No        | Número de documento a consultar, sin espacios ni puntos. |

#### Consulta por Nombre Completo

| Nombre     | Tipo   | Requerido | Descripción                                                                                          |
| ---------- | ------ | --------- | ---------------------------------------------------------------------------------------------------- |
| `fullName` | string | No        | En lugar de documentType y documentNumber, puede pasar el nombre directamente de la persona/empresa. |

### Solicitud

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/fbi",
  params: { documentType: "CC", documentNumber: "80251972" },
  headers: {
    Accept: "application/json",
    Authorization: "jwt <tu_token>",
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
    'Accept': "application/json",
    'Authorization': "JWT token"
}

conn.request("GET", "/v2/fbi?fullName=Mateo%20Verifik", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "JWT token"
]

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/fbi?fullName=Mateo%20Verifik")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "GET"
request.allHTTPHeaderFields = headers

let session = URLSession.shared
let dataTask = session.dataTask(with: request as URLRequest, completionHandler: { (data, response, error) -> Void in
  if (error != nil) {
    print(error as Any)
  } else {
    let httpResponse = response as? HTTPURLResponse
    print(httpResponse)
  }
})

dataTask.resume()
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/fbi?fullName=Mateo Verifik', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'JWT token',
  ],
]);

echo $response->getBody();
```

### Respuesta

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": ["WILVER", "VILLEGAS", "PALOMINO"],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

### Características

- **Verificación de Base de Datos FBI**: Realizar verificaciones en tiempo real contra la base de datos del FBI
- **Múltiples Métodos de Consulta**: Buscar por tipo de documento/número o nombre completo
- **Datos de Identidad Completos**: Retorna nombre completo, primer nombre, apellido e información del documento
- **Detección de Coincidencias**: Indica si la persona se encuentra en la base de datos del FBI con referencia de URL directa
- **Respuesta Estructurada**: Formato de datos organizado para fácil integración
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios
