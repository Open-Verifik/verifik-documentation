# Argentina - Ciudadano Argentino Completo

> Valida titulares de DNI argentino con campos adicionales como fecha de nacimiento, género y estado de vida.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/argentina-extra/

La API de Verificación de Identidad de Verifik te ayuda a autenticar ciudadanos argentinos usando datos oficiales del gobierno. Este endpoint devuelve campos ampliados respecto a la cédula estándar, entre ellos **fecha de nacimiento**, **género**, partes del nombre e **indicador de vida** (`isAlive`).

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Nombre completo y número de DNI**: Soporta *Documento Nacional de Identidad* (DNI), tipo de documento `DNIAR`.
-   **Coincidencia de identidad**: Confirma que el número de documento corresponde a una persona registrada.
-   **Datos extra**: Devuelve **fecha de nacimiento**, **género**, **nombre**, **apellido**, **nombre completo**, **arrayName** (tokens del nombre) e **isAlive**.

Al verificar estos detalles, puedes tener la certeza de que la persona con la que tratas es real y posee un documento válido, reduciendo significativamente el riesgo de suplantación y fraude.

## Referencia de API

### Endpoint

```
https://api.verifik.co/v2/ar/cedula/extra
```

### Encabezados

| Nombre          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre             | Tipo   | Requerido | Descripción                                                                 |
| ------------------ | ------ | --------- | --------------------------------------------------------------------------- |
| `documentType`     | string | Sí        | Tipo de documento. Valor permitido: `DNIAR`.                                |
| `documentNumber`   | string | Sí        | Número de DNI a consultar, sin espacios.                                    |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/cedula/extra',
  params: { documentType: 'DNIAR', documentNumber: '44768756' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <token>',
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
    'Authorization': "Bearer <token>"
}

conn.request(
    "GET",
    "/v2/ar/cedula/extra?documentType=DNIAR&documentNumber=44768756",
    headers=headers
)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ar/cedula/extra', [
  'query' => [
    'documentType' => 'DNIAR',
    'documentNumber' => '44768756',
  ],
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <token>',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "Bearer <token>"
]

let request = NSMutableURLRequest(
  url: NSURL(string: "https://api.verifik.co/v2/ar/cedula/extra?documentType=DNIAR&documentNumber=44768756")! as URL,
  cachePolicy: .useProtocolCachePolicy,
  timeoutInterval: 10.0
)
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

### Respuesta

#### 200

```json
{
    "data": {
        "documentType": "DNIAR",
        "documentNumber": "44768756",
        "firstName": "MARIA LOURDES",
        "lastName": "ARCE",
        "fullName": "MARIA LOURDES ARCE",
        "arrayName": [
            "MARIA",
            "LOURDES",
            "ARCE"
        ],
        "gender": "F",
        "dateOfBirth": "2003-03-25",
        "isAlive": true
    },
    "signature": {
        "dateTime": "April 15, 2026 5:43 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "B7T6Y"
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

#### 409 (Tipo inválido)

```json
{
    "code": "MissingParameter",
    "message": "documentType must be one of: [DNIAR]"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
    "code": "InternalServerError",
    "message": "Server error."
}
```

### Notas

- `documentType` debe ser `DNIAR`.
- `gender` se devuelve como código de una letra (por ejemplo `F` o `M`) cuando está disponible.
- `isAlive` indica si el registro reporta a la persona como viva al momento de la consulta.

---

## Casos de uso comunes

- **Fintech y banca**: Enriquecer el onboarding con fecha de nacimiento y comprobación de vida.
- **E-commerce y delivery**: Validar repartidores o cuentas de alto valor con señales de identidad más fuertes.
- **RR. HH. y reclutamiento**: Confirmar datos del candidato frente a registros oficiales.
- **Seguros y salud**: Apoyar reglas de edad y elegibilidad con fechas de nacimiento verificadas.

## Fuentes oficiales y confiabilidad

Nos conectamos directamente con fuentes oficiales del gobierno argentino para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios clave

- **Señal de identidad más completa**: Fecha de nacimiento, género e indicador de vida junto con nombre y número de documento.
- **Cumplimiento automatizado**: Agiliza tus verificaciones KYC para prevenir fraudes sin añadir fricción a tus usuarios.
- **Resultados instantáneos**: Verificaciones en segundos, adecuadas para onboarding digital en tiempo real.
- **Datos confiables**: Información obtenida directamente de registros oficiales.
- **Integración sencilla**: API REST y SDKs compatibles.

## Cumplimiento y seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina.
Nuestras APIs automatizan procesos de KYC, KYB, AML y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina y más allá.
