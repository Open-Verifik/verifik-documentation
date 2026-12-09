# Colombia - Verificar Cumplimiento Policial con Medidas Correctivas

> Consulta RNMC de la Policía. El cliente envía la fecha de expedición. Cuesta 0.30 créditos y acepta CC, CE, PPT y PA.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial/

## Referencia de API

### Endpoint

```
https://api.verifik.co/v2/co/policia/rnmc
```

El servicio RNMC de Policía verifica si una persona tiene medidas correctivas pendientes. Tú envías el tipo de documento, el número de documento y la fecha de expedición.

**Costo: 0.30 créditos.** Tipos de documento aceptados: `CC`, `CE`, `PPT` y `PA`.

Si tienes una cédula de ciudadanía (`CC`) y no quieres enviar la fecha de expedición, usa [RNMC de la Policía premium](/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial-premium). Esa consulta cuesta **1.20 créditos** y devuelve el mismo resultado de medidas correctivas.

Este servicio ayuda a asegurar que los individuos cumplan con las medidas correctivas y apoya la toma de decisiones informadas basadas en su estatus de cumplimiento.

### Headers

| Nombre         | Valor              |
| -------------- | ------------------ |
| Content-Type   | `application/json` |
| Authorization  | `Bearer <token>`   |

### Parámetros

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

| Nombre             | Tipo   | Requerido | Descripción                                                                 |
| ------------------ | ------ | --------- | --------------------------------------------------------------------------- |
| `documentType`     | string | Sí        | Tipo de documento. Parámetros válidos: CC, CE, PPT, PA.                |
| `documentNumber`   | string | Sí        | Número de documento de la persona a consultar, sin espacios ni puntos.       |
| `date`             | string | Sí        | Fecha de expedición del documento. Formato válido: DD/MM/YYYY.              |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/co/policia/rnmc',
  params: {
    documentType: 'CC',
    documentNumber: '123456789',
    date: '10/10/2020'
  },
  headers: {
    Accept: 'application/json',
    Authorization: 'jwt <tu_token>'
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

headers = {
    'Accept': "application/json",
    'Authorization': "JWT token"
}

conn.request("GET", "/v2/co/policia/rnmc?documentType=CC&documentNumber=123456789&date=10/10/2020", headers=headers)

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

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&documentNumber=123456789&date=10/10/2020")! as URL,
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

$response = $client->request('GET', 'https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&documentNumber=123456789&date=10/10/2020', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'JWT token',
  ],
]);

echo $response->getBody();
```

### Response

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "correctiveMeasures": [
      {
        "attribution": "INSPECTOR DE POLICÍA",
        "address": "KR 12 26 25",
        "status": "IMPONER O RATIFICAR MEDIDA",
        "measure": "Multa General Tipo 2",
        "referredTo": "INSPECCION PERMANENTE TURNO 3"
      }
    ],
    "date": "22/07/2005",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK",
    "records": [
      {
        "date": "16/12/2023 01:46:37 p. m.",
        "department": "CALDAS",
        "file": "17-001-6-2023-20697",
        "format": "002",
        "identification": "123456789",
        "municipality": "MANIZALES",
        "offender": "MATEO VERIFIK"
      }
    ]
  },
  "signature": {
    "dateTime": "April 18, 2024 6:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "12NC7"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo de Documento Inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

### Features

-   **Corrective Measures Verification**: Query pending corrective measures
-   **Detailed Information**: Details about corrective measures and police records
-   **Compliance**: Helps ensure compliance with corrective measures
-   **Structured Response**: Organized data format for easy integration
-   **Multiple Programming Languages**: Support for JavaScript, Python, PHP and Swift
-   **Error Handling**: Comprehensive error responses for various scenarios
