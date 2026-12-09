# 🇨🇴 Colômbia — SIGEP por nome completo

> Pesquise no diretório SIGEP pelo nome completo (servidores e contratados).

> Canonical docs: https://docs.verifik.co/verifik-pt/legal/sigep-public-servant-by-name/
### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/name
```

Use o parâmetro **`fullName`**. Com **documento**, prefira [SIGEP por documento](/verifik-pt/legal/sigep-public-servant-by-number).

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `fullName` | string | yes | Nome completo para buscar. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sigep/name", {
	params: { fullName: "FRANCIA ELENA MARQUEZ MINA" },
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

url = "https://api.verifik.co/v2/co/sigep/name"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"fullName": "FRANCIA ELENA MARQUEZ MINA"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"fullName": "FRANCIA ELENA MARQUEZ MINA",
		"legend": "",
		"records": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 27, 2025 8:46 AM"
	},
	"id": "4ROH0"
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
	"message": "missing fullName\n"
}
```

### Notas

- **`fullName`** obrigatório.
- **200** com **`records`** vazio é possível.
- Falha no SIGEP: **409** `Endpoint_out_of_service`.
