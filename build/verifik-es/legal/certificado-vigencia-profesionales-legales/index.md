# Certificado de Vigencia para Profesionales Legales

> Verificar el estado actual y vigencia de profesionales legales en Colombia
> Canonical docs: https://docs.verifik.co/verifik-es/legal/certificado-vigencia-profesionales-legales/

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

Consulta la vigencia del certificado profesional en Colombia enviando **`documentType`**, **`documentNumber`** y **`quality`** en la **query**. Solo se aceptan **`CC`** o **`CE`**. El campo **`encalidad`** llega con la grafía devuelta por la API.

### Encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre           | Tipo   | Requerido | Descripción                                                                 |
| ---------------- | ------ | --------- | --------------------------------------------------------------------------- |
| `documentType`   | string | Sí        | `CC` o `CE` solamente.                                                      |
| `documentNumber` | string | Sí        | Número de documento del profesional a consultar.                             |
| `quality`        | string | Sí        | Código de calidad profesional (p. ej. `ABG`, `JUEZPAZ`, `LT`).              |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/co/rama/certificado/vigencia',
  params: {
    documentType: 'CC',
    documentNumber: '123456789',
    quality: 'ABG'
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

conn.request("GET", "/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=123456789&quality=ABG", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=123456789&quality=ABG', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'JWT token',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "JWT token"
]

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=123456789&quality=ABG")! as URL,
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

### Respuesta

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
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
  "message": "Error de validación (parámetro faltante o inválido, o documentType distinto de CC/CE)."
}
```

## Características

-   **Verificación Profesional**: Verificar el estado actual de profesionales legales en Colombia
-   **Múltiples Tipos Profesionales**: Soporte para ABG (Abogado), JUEZPAZ (Juez de Paz) y LT (Técnico Legal)
-   **Seguimiento de Estado**: Verificar si el profesional está actualmente activo (Vigente) o inactivo
-   **Detalles de Certificación**: Acceder a fechas de creación y expedición de certificaciones profesionales
-   **Identificación Única**: Obtener identificador único de currículum para cada profesional
-   **Información de Licencia**: Acceder a números de licencia profesional y detalles
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP, y Swift
-   **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios

## Casos de Uso

- **Verificación Profesional**: Verificar credenciales y estado de profesionales legales
- **Debida Diligencia**: Verificar estado profesional durante consultas legales
- **Verificación de Cumplimiento**: Asegurar que los profesionales legales cumplan con requisitos actuales
- **Verificaciones de Antecedentes**: Verificar historial profesional y estado actual
- **Servicios Legales**: Validar profesionales antes de contratar sus servicios

### Notas

- En la API solo son válidos **`CC`** y **`CE`** como **`documentType`** (no NIT).
- Los valores habituales de **`quality`** incluyen **`ABG`**, **`JUEZPAZ`** y **`LT`**.
