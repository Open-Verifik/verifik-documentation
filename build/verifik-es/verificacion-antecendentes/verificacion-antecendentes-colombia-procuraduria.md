# Colombia - Antecedentes Disciplinarios (Procuraduría)

> El servicio para verificar antecedentes disciplinarios de individuos en Colombia (procuraduría). Al proporcionar el tipo de documento y número, puede recuperar información sobre el nombre del individuo y si tiene antecedentes disciplinarios.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-procuraduria/

## Referencia de API

### Endpoint

```
https://api.verifik.co/v2/co/procuraduria/antecedentes
```

El servicio para verificar antecedentes disciplinarios de individuos en Colombia (procuraduría). Al proporcionar el tipo de documento y número, puede recuperar información sobre el nombre del individuo y si tiene antecedentes disciplinarios. La respuesta incluye detalles sobre sanciones, instancias, delitos e inhabilidades asociadas con el registro del individuo.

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
| `documentType`     | string | Sí        | Tipo de documento. Parámetro permitido: CC, PEP, CE.                        |
| `documentNumber`   | string | Sí        | Número de documento de la persona a consultar, sin espacios ni puntos.       |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/co/procuraduria/antecedentes',
  params: {documentType: 'CC', documentNumber: '123456789'},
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

conn.request("GET", "/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=123456789", headers=headers)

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

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=123456789")! as URL,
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

$response = $client->request('GET', 'https://api.verifik.co/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=123456789', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'JWT token',
  ],
]);

echo $response->getBody();
```

### Response

#### 200 (Con Antecedentes)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "19592793",
    "citizen": "JAIMER MARABITH PEREZ PEREZ",
    "hasRecord": true,
    "isRequired": false,
    "legend": "Consulta en línea de Antecedentes Disiplinarios, La Procuraduria General de la Nacion certifica Que siendo las 9:46:41 PM horas del 2/8/2022 el Señor(a) JAIMER MARABITH PEREZ PEREZ identificado(a) con Cédula de ciudadanía Número 19592793 El ciudadano si presenta antecedentes.",
    "antecedentes": [
      {
        "sanciones": [
          {
            "Sancion": "PRISION",
            "Termino": "78 MESES",
            "Clase": "PRINCIPAL",
            "Suspendida": ""
          },
          {
            "Sancion": "INHABILIDAD PARA EL EJERCICIO DE DERECHOS Y FUNCIONES PUBLICAS",
            "Termino": "78 MESES",
            "Clase": "ACCESORIA",
            "Suspendida": ""
          }
        ],
        "instancias": [
          {
            "Nombre": "PRIMERA",
            "Autoridad": "JUZGADO 2 PENAL DEL CIRCUITO ESPECIALIZADO DE DESCONGESTION - SANTA MARTA (MAGDALENA)",
            "Fecha providencia": "30/06/2015",
            "fecha efecto Juridicos": "13/06/2016"
          }
        ],
        "delitos": [
          {
            "Descripcion del Delito": "HOMICIDIO (LEY 599 DE 2000)"
          }
        ],
        "inhabilidades": [
          {
            "Módulo": "PENAL",
            "Inhabilidad legal": "INHABILIDAD PARA DESEMPEÑAR CARGOS PÚBLICO LEY 734 ART 38 NUM 1",
            "Fecha de inicio": "13/06/2016",
            "Fecha fin": "12/06/2026"
          }
        ]
      }
    ]
  },
  "signature": {
    "dateTime": "August 2, 2022 4:46 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin Antecedentes)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "antecedentes": [],
    "isRequired": false,
    "legend": "Consulta en línea de Antecedentes Disiplinarios, La Procuraduria General de la Nacion certifica Que siendo las 15 horas del 31/08/2022 el Señor(a) NICOLAS HERNANDEZ TOVAR identificado(a) con Cédula de ciudadanía Número 1023942104 El ciudadano no presenta antecedentes.",
    "expeditionDate": "Esta información ha sido catalogada como semi privada y no está disponible para su entrega de forma temporal. - RNEC 2686",
    "expeditionPlace": "Esta información ha sido catalogada como semi privada y no está disponible para su entrega de forma temporal. - RNEC 2686",
    "dateOfBirth": "Esta información ha sido catalogada como semi privada y no está disponible para su entrega de forma temporal. - RNEC 2686"
  },
  "signature": {
    "dateTime": "August 31, 2022 3:53 PM",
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

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Error del Servidor)

```json
{
  "code": "Conflict",
  "message": "Server_Not_Response_From_Procuraduria"
}
```

### Features

-   **Disciplinary Records**: Verify disciplinary records in the Attorney General's Office
-   **Detailed Information**: Details about sanctions, instances, crimes and ineligibilities
-   **Official Certification**: Certificates issued by the Attorney General of the Nation
-   **Structured Response**: Organized data format for easy integration
-   **Multiple Programming Languages**: Support for JavaScript, Python, PHP and Swift
-   **Error Handling**: Comprehensive error responses for various scenarios
