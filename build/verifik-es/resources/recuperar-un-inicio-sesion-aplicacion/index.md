# Recuperar un Inicio de Sesión de Aplicación

> Recupera un solo registro de inicio de sesión de aplicación por su ID con campos poblados opcionales

> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-un-inicio-sesion-aplicacion/
### Endpoint

```
GET https://api.verifik.co/v2/app-logins/{id}
```

### Encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo   | Requerido | Descripción                                                                       |
| ------ | ------ | --------- | --------------------------------------------------------------------------------- |
| `id`   | string | Sí        | El ID único del registro de inicio de sesión de aplicación que deseas recuperar  |

### Parámetros de Consulta

| Nombre        | Tipo  | Requerido | Descripción                                                                                         |
| ------------- | ----- | --------- | --------------------------------------------------------------------------------------------------- |
| `populates[]` | array | No        | Un array que especifica qué campos de validación poblar (por ejemplo, `biometricValidation`)       |

### Solicitud

#### Node.js

```javascript
import axios from 'axios';

const options = {
	method: 'GET',
	url: 'https://api.verifik.co/v2/app-logins/66e464acbad79f3a380d408f',
	params: {
		'populates[]': ['biometricValidation']
	},
	headers: {
		'Content-Type': 'application/json',
		'Authorization': 'Bearer <your_token>'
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
	'Content-Type': 'application/json',
	'Authorization': 'Bearer <your_token>'
}

conn.request("GET", "/v2/app-logins/66e464acbad79f3a380d408f?populates[]=biometricValidation", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/app-logins/66e464acbad79f3a380d408f?populates[]=biometricValidation', [
	'headers' => [
		'Content-Type' => 'application/json',
		'Authorization' => 'Bearer <your_token>',
	],
]);

echo $response->getBody();
```

#### Go

```go
package main

import (
		"fmt"
		"io"
		"net/http"
)

func main() {
		url := "https://api.verifik.co/v2/app-logins/66e464acbad79f3a380d408f?populates[]=biometricValidation"

		req, _ := http.NewRequest("GET", url, nil)

		req.Header.Add("Content-Type", "application/json")
		req.Header.Add("Authorization", "Bearer <your_token>")

		res, _ := http.DefaultClient.Do(req)

		defer res.Body.Close()
		body, _ := io.ReadAll(res.Body)

		fmt.Println(string(body))
}
```

### Respuesta

#### 200

```json
{
	"data": {
		"_id": "66e464acbad79f3a380d408f",
		"client": "613375a1eab2fe08527f81e2",
		"name": "",
		"status": "pending",
		"project": "6266193db77ccc8111730c90",
		"projectFlow": "658ed28b0990f300134d7b78",
		"type": "faceliveness",
		"biometricValidation": "66e464acbad79f3a380d408d",
		"accessControlLog": "66e464acbad79f3a380d4090",
		"updatedAt": "2024-09-13T16:13:32.942Z",
		"createdAt": "2024-09-13T16:13:32.942Z",
		"__v": 0
	}
}
```

#### 404

```json
{
	"code": "NotFound",
	"message": "Registro no encontrado."
}
```
