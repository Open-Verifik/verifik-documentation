# Colômbia — Consulta de cidadão via Registraduría (SCCRC)

> Consulte um registro civil de nascimento colombiano por número de documento via GET /v2/co/cedula/registraduria (somente Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-cedula-registraduria/

Consulte um registro civil de **nascimento** (*registro civil de nacimiento*) da **Registraduría Nacional del Estado Civil** (**SCCRC**) usando o número de **cédula (CC)**.

Diferente de [cidadão por documento](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), este endpoint usa **somente a Registraduría** — não tenta Procuraduría nem DIAN.

## O que esta API retorna

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** quando disponíveis
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- Resposta Verifik **assinada**

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

Também disponível como **`POST`**. **`GET`** usa **query parameters** abaixo.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentType` | string | yes | Deve ser **`CC`** | `CC` |
| `documentNumber` | string | yes | Número da cédula colombiana | `1032386359` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/registraduria", {
	params: {
		documentType: "CC",
		documentNumber: "1032386359",
	},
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

url = "https://api.verifik.co/v2/co/cedula/registraduria"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1032386359"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "1032386359",
		"firstName": "LILIA MANUELA",
		"lastName": "LESPORT FERNANDEZ",
		"fullName": "LILIA MANUELA LESPORT FERNANDEZ",
		"arrayName": ["LILIA", "MANUELA", "LESPORT", "FERNANDEZ"],
		"sexo": "FEMENINO",
		"serial": "0043721066",
		"oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
		"expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
		"fecha": "29 DE DICIEMBRE DE 2009",
		"dateOfBirth": "29 DE DICIEMBRE DE 2009",
		"recordType": "REGISTRO CIVIL DE NACIMIENTO"
	},
	"signature": {
		"dateTime": "July 22, 2026 12:00 PM",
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
	"message": "missing documentNumber"
}
```

## Recursos

- Consulta SCCRC em **modo documento** (somente CC)
- Sem Procuraduría nem DIAN
- Resposta de registro único
- **GET** e **POST** compartilham o mesmo handler

### Notas

- **`documentType`** deve ser **`CC`**.
- A busca SCCRC por documento pode retornar **404** mesmo quando [por nome](/identity-validation/colombia/colombian-citizen-by-name) encontra a pessoa.
- Indisponibilidade temporária pode aparecer como **409** (`Endpoint_out_of_service`).
- Relacionado: [Cidadão por documento](/identity-validation/colombia/colombian-citizen), [Por nome](/identity-validation/colombia/colombian-citizen-by-name), [Por serial](/identity/colombia-registraduria-serial).
