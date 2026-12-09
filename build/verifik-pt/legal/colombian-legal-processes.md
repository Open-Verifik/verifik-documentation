# 🇨🇴 Colômbia — Processos judiciais

> Liste processos judiciais na Colômbia por CC ou NIT (Rama Judicial).

> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombian-legal-processes/
### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

Envie **`documentType`** (`CC` ou `NIT`) e **`documentNumber`** na **query**. A consulta depende de **correspondência por nome**; a lista pode vir vazia.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | `CC` ou `NIT`. |
| `documentNumber` | string | yes | Número a consultar. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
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

url = "https://api.verifik.co/v2/co/rama/procesos"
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
		"consultedSubject": "MATEO VERIFIK",
		"documentNumber": "123456789",
		"documentType": "CC",
		"list": [
			{
				"despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
				"departamento": "BOGOTÁ",
				"fechaProceso": "2007-09-21T00:00:00",
				"llaveProceso": "110014003XXXXXXXXX"
			}
		],
		"pagination": {
			"page": "1",
			"pages": "2",
			"records": "21"
		}
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "March 3, 2022 3:55 PM"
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
	"message": "Erro de validação (documentType deve ser CC ou NIT)."
}
```

### Notas

- Apenas **`CC`** e **`NIT`** são aceitos para **`documentType`**.
