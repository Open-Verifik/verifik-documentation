# Colombia — Situación militar

> Consulta la situación militar en Colombia con cédula de ciudadanía (CC). Datos oficiales vía Verifik.

> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-situacion-militar/
### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

Consulta la **situación militar** con **`documentType=CC`** y el número de cédula. Solo se acepta **CC** (Cédula de Ciudadanía).

### Encabezados

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Name             | Type   | Required | Description                                        |
| ---------------- | ------ | -------- | -------------------------------------------------- |
| `documentType`   | string | Sí       | Debe ser `CC`. No se aceptan CE, PPT u otros tipos. |
| `documentNumber` | string | Sí       | Número de la cédula a consultar.                    |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/situacion-militar", {
	params: { documentType: "CC", documentNumber: "1121329661" },
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/situacion-militar"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1121329661"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
	"data": {
		"adress": "Texto de dirección o guía según la fuente",
		"documentNumber": "1121329661",
		"documentType": "CC",
		"fullName": "APELLIDO NOMBRE",
		"place": "Texto de lugar del registro",
		"remissSince": "Fecha o texto de estado si aplica",
		"state": "Texto de situación militar"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "April 20, 2026 10:00 AM"
	},
	"id": "ABC12"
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
	"message": "Error de validación (parámetro faltante o documentType distinto de CC)."
}
```

El campo `adress` se escribe tal como lo devuelve la API.

### Notas

- Solo **`CC`** es válido para **`documentType`**.
- La disponibilidad y el contenido de los campos dependen del registro en la fuente oficial.
