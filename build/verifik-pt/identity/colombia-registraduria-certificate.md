# 🇨🇴 Colômbia — Certificado de validade da cédula (Registraduría)

> Certificado oficial de validade da cédula colombiana (CC) com número e data de expedição.

> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-registraduria-certificate/
### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

Somente titulares de **CC**. Produção exige **`documentType=CC`**, **`documentNumber`** e **`date`** (`DD/MM/YYYY`). Os mesmos campos em **`POST`** JSON.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | sim | Deve ser **`CC`**. |
| `documentNumber` | string | sim | Número da CC sem espaços ou pontuação. |
| `date` | string | sim | **Data de expedição** do documento **`DD/MM/YYYY`**. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/certificado", {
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

url = "https://api.verifik.co/v2/co/registraduria/certificado"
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
		"codigoVerificacion": "ABC123XYZ",
		"novedad": "VIGENTE",
		"pdfBase64": "JVBERi0xLjQK...",
		"documento": {
			"cedula": "123456789",
			"fechaExpedicion": "10/10/2020",
			"lugarExpedicion": "BOGOTA D.C.",
			"nombre": "JUAN PEREZ"
		}
	},
	"signature": {
		"dateTime": "August 23, 2022 11:42 AM",
		"message": "Certified by Verifik.co"
	}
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
	"message": "date format required: DD/MM/YYYY\n"
}
```

### Notas

- **`date`** é a **data de expedição**, não a data de nascimento.
- **`GET`** e **`POST`** usam o mesmo handler.
- **pdfBase64** pode conter dados pessoais.
