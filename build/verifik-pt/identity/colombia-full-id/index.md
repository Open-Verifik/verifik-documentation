# 🇨🇴 Colômbia — RG com dados estendidos

> CC com data de emissão em DD/MM/AAAA (dados estendidos).

> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-full-id/
### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

**`documentType`**=`CC`, **`documentNumber`**, data de emissão **`date`** (`DD/MM/AAAA`). O mesmo em **`POST`**.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | Apenas **`CC`**. |
| `documentNumber` | string | yes | Número sem espaços. |
| `date` | string | yes | **Data de emissão** **`DD/MM/AAAA`**. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/extra", {
	params: { documentType: "CC", documentNumber: "123456789", date: "10/10/2020" },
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

url = "https://api.verifik.co/v2/co/cedula/extra"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789", "date": "10/10/2020"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "123456789",
		"fullName": "MATEO VERIFIK",
		"gender": "HOMBRE",
		"isAlive": true
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "August 23, 2022 11:42 AM"
	}
}
```

#### 404 (Não encontrado)

```json
{
	"code": "NotFound",
	"message": "Record not found."
}
```

Retornado quando a fonte governamental oficial confirma que o documento não existe ou que a data de emissão não corresponde (após confirmação dupla).

#### 409 (Indisponível / Parâmetro incorreto)

```json
{
	"code": "Conflict",
	"message": "Endpoint_out_of_service"
}
```

Retornado quando a fonte oficial (RNEC / SIMO) enfrenta instabilidade, manutenção ou tempo limite. **Nenhum crédito é debitado**.

```json
{
	"code": "MissingParameter",
	"message": "date format required: DD/MM/YYYY\n"
}
```

### Notas

- **`date`** é a data de **emissão**, não de nascimento.
- **Semântica 404 vs 409**: O status 404 é estritamente reservado para registros inexistentes confirmados. Falhas na fonte oficial retornam **409 `Endpoint_out_of_service`** sem cobrança.
- Pode incluir dados pessoais sensíveis.
