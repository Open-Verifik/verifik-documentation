# Listar Todos los Inicios de Sesión de Aplicación

> Recupera una lista de todos los intentos de inicio de sesión de aplicación con información de validación detallada

> Canonical docs: https://docs.verifik.co/verifik-es/recursos/inicios-de-sesion-de-app/listar-los-inicios-de-sesion-en-la-app/
### Endpoint

```
GET https://api.verifik.co/v2/app-logins
```

### Encabezados

| Nombre        | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre del Parámetro               | Tipo   | Requerido | Descripción                                                                                                                      |
| ---------------------------------- | ------ | -------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `page`                             | number | No       | Especifica la página de los resultados a recuperar. Por defecto es `1`                                                           |
| `populates[]`                      | array  | No       | Un array que especifica qué validaciones incluir (por ejemplo, `emailValidation`, `phoneValidation`, `biometricValidation`)      |
| `sort`                             | string | No       | Campo por el cual ordenar los resultados. Por defecto es por fecha de creación (`-createdAt`)                                   |
| `where-exists_emailValidation`     | number | No       | Filtrar resultados donde existe validación de correo electrónico (`1` para incluir)                                             |
| `where-exists_phoneValidation`     | number | No       | Filtrar resultados donde existe validación de teléfono (`1` para incluir)                                                       |
| `where-exists_biometricValidation` | number | No       | Filtrar resultados donde existe validación biométrica (`1` para incluir)                                                        |
| `like_name`                        | string | No       | Buscar resultados por nombre (soporta coincidencia parcial)                                                                      |

### Solicitud

#### Node.js

```javascript
import axios from 'axios';

const options = {
	method: 'GET',
	url: 'https://api.verifik.co/v2/app-logins',
	params: {
		page: 1,
		'populates[]': ['emailValidation', 'phoneValidation', 'biometricValidation'],
		sort: '-createdAt'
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

conn.request("GET", "/v2/app-logins?page=1&populates[]=emailValidation&populates[]=phoneValidation&populates[]=biometricValidation&sort=-createdAt", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/app-logins?page=1&populates[]=emailValidation&populates[]=phoneValidation&populates[]=biometricValidation&sort=-createdAt', [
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
		url := "https://api.verifik.co/v2/app-logins?page=1&populates[]=emailValidation&populates[]=phoneValidation&populates[]=biometricValidation&sort=-createdAt"

		req, _ := http.NewRequest("GET", url, nil)

		req.Header.Add("Content-Type", "application/json")
		req.Header.Add("Authorization", "Bearer <your_token>")

		res, _ := http.DefaultClient.Do(req)

		defer res.Body.Close()
		body, _ := io.ReadAll(res.Body)

		fmt.Println(string(body))
}
```

### Response

#### 200

```json
{
	"data": [
		{
			"_id": "66e49e46dbfa9731ceb9d477",
			"client": "613375a1eab2fe08527f81e2",
			"name": "Verifik Main Account",
			"status": "validated",
			"project": "6266193db77ccc8111730c90",
			"projectFlow": "658ed28b0990f300134d7b78",
			"type": "email",
			"emailValidation": {
				"_id": "66e49e45dbfa9731ceb9d475",
				"client": "613375a1eab2fe08527f81e2",
				"project": "6266193db77ccc8111730c90",
				"projectFlow": "658ed28b0990f300134d7b78",
				"status": "validated",
				"validationMethod": "verificationCode",
				"email": "miguel.trevinom@gmail.com",
				"emailData": {
					"firstName": "Verifik Main Account",
					"title": "Verifik Client App",
					"projectName": "Verifik Client App",
					"contactEmail": "miguel@verifik.co",
					"logo": "https://cdn.verifik.co/projects/VerifikClientApp_1726146056389-image.png",
					"authLink": "http://localhost:4400/sign-in/6266193db77ccc8111730c90?email=miguel.trevinom@gmail.com&otp=",
					"buttonColor": "#14AE5C",
					"buttonTxtColor": "#FFF"
				},
				"otp": "$2a$10$mMYT2vE6sx3J898UOPDeFeADuXYE3Gktkx9DwVUmDr0uiAu1qdp.y",
				"expiresAt": "2024-09-13T20:29:17.000Z",
				"extraParams": [],
				"type": "login",
				"redirectUrl": "https://verifik.app",
				"requires2FA": false,
				"ipAddress": "::ffff:172.17.0.1",
				"updatedAt": "2024-09-13T20:19:47.927Z",
				"createdAt": "2024-09-13T20:19:18.660Z",
				"__v": 0
			}
		}
	]
}
```
