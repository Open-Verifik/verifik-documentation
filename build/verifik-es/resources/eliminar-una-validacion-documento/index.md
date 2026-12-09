# Eliminar una Validación de Documento

> Elimina de forma permanente un registro específico de validación de documento

> Canonical docs: https://docs.verifik.co/verifik-es/resources/eliminar-una-validacion-documento/
### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Con este servicio puedes eliminar de forma permanente un registro específico de Validación de Documento de tu cuenta de Verifik. Esta acción no se puede deshacer y eliminará por completo los datos de la validación del documento.

### Encabezados

#### Content-Type

Tipo: String
Requerido: Sí

`application/json`

#### Authorization

Tipo: String
Requerido: Sí

`Bearer {YOUR_ACCESS_TOKEN}`

### Parámetros de Ruta

#### `id`

Tipo: string
Requerido: Sí

El identificador único de la Validación de Documento que deseas eliminar.

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const options = {
    method: "DELETE",
    url: "https://api.verifik.co/v2/document-validations/document_validation_123456789",
    headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer <your_token>",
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
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <your_token>'
}

conn.request("DELETE", "/v2/document-validations/document_validation_123456789", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('DELETE', 'https://api.verifik.co/v2/document-validations/document_validation_123456789', [
  'headers' => [
    'Content-Type' => 'application/json',
    'Authorization' => 'Bearer <your_token>',
  ]
]);

echo $response->getBody();
```

#### Go

```go
package main

import (
  "fmt"
  "net/http"
  "io/ioutil"
)

func main() {
  url := "https://api.verifik.co/v2/document-validations/document_validation_123456789"

  req, _ := http.NewRequest("DELETE", url, nil)

  req.Header.Add("Content-Type", "application/json")
  req.Header.Add("Authorization", "Bearer <your_token>")

  res, _ := http.DefaultClient.Do(req)

  defer res.Body.Close()
  body, _ := ioutil.ReadAll(res.Body)

  fmt.Println(string(body))
}
```

### Respuesta

#### 200

```json
{
    "success": true,
    "message": "Document validation deleted successfully",
    "signature": {
        "dateTime": "April 11, 2023 12:25 PM",
        "message": "Certified by Verifik.co"
    }
}
```

#### 404

```json
{
    "error": "Document validation not found",
    "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

#### 401

```json
{
    "error": "Unauthorized",
    "message": "UNAUTHORIZED"
}
```

### Notas Importantes

-   **Eliminación permanente**: Esta acción no se puede deshacer. Todos los datos de la validación del documento se eliminarán de forma permanente.
-   **Datos asociados**: Eliminar una validación de documento puede afectar registros de aplicación o flujos de proyecto relacionados.
-   **Respaldo**: Considera respaldar la información importante antes de eliminar.

### Características

-   **Eliminación permanente**: Elimina por completo el registro de validación de documento
-   **Identificación por ID**: Usa un ID único para identificar la validación a eliminar
-   **Confirmación de éxito**: Respuesta de confirmación cuando la eliminación es exitosa
-   **Manejo de errores**: Respuestas de error para casos de no encontrado y no autorizado
-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Go
-   **Seguridad**: Requiere autenticación con token de acceso
-   **Advertencias**: Notas importantes sobre la naturaleza permanente de la eliminación
