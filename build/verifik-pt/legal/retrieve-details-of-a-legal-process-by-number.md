# 🇨🇴 Colômbia — Detalhe de processo judicial

> Consulte detalhes de um processo na Colômbia pelo número (Rama Judicial).

> Canonical docs: https://docs.verifik.co/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number/
### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

Inclua **`processNumber`** como **último segmento** do caminho. Normalmente o **`llaveProceso`** retornado em [Processos judiciais](/verifik-pt/legal/colombian-legal-processes).

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `processNumber` | string | yes | Parâmetro de rota (mín. 7 caracteres). |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const processNumber = "18738473";

const { data } = await axios.get(
	`https://api.verifik.co/v2/co/rama/proceso/${processNumber}`,
	{
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
		},
	},
);
console.log(data);
```

#### Python

```python
import os, requests

process_number = "18738473"
url = f"https://api.verifik.co/v2/co/rama/proceso/{process_number}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
r = requests.get(url, headers=headers)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"processNumber": "18738473",
		"details": {},
		"subjects": [],
		"actions": []
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 30, 2022 1:26 PM"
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
	"message": "\"processNumber\" length must be at least 7 characters long"
}
```

### Notas

- **`processNumber`** vai no **path** (o Explorer pode exibir como campo).
- **409** costuma indicar número ausente ou inválido.
