# 🇨🇴 Colômbia — Consulta de advogados

> Consulte o cadastro público de advogados na Colômbia com CC, CE ou NIT.

> Canonical docs: https://docs.verifik.co/verifik-pt/legal/lawyer-verification/
### Endpoint

```
GET https://api.verifik.co/v2/co/rama/abogados
```

Envie **`documentType`** (`CC`, `CE` ou `NIT`) e **`documentNumber`** na **query**. Os registros vêm no array **`results`**.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | `CC`, `CE` ou `NIT`. |
| `documentNumber` | string | yes | Número a consultar. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/abogados", {
	params: { documentType: "CC", documentNumber: "123456789" },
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

url = "https://api.verifik.co/v2/co/rama/abogados"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"documentNumber": "123456789",
		"documentType": "CC",
		"firstName": "María",
		"fullName": "María González López",
		"lastName": "González López",
		"results": [
			{
				"documentNumber": "123456789",
				"documentTypeName": "Cédula de ciudadanía",
				"firstName": "María",
				"lastName": "González López",
				"statusName": "Vigente",
				"tarcarliceNumber": "987654"
			}
		]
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
	"message": "Erro de validação (documentType deve ser CC, NIT ou CE)."
}
```

### Notas

- Apenas **`CC`**, **`CE`** e **`NIT`** são aceitos para **`documentType`**.
