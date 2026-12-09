# Colômbia — Registro civil de casamento (SCCRC)

> Pesquise registros civis de casamento colombianos por documento, nome ou serial via GET /v2/co/registraduria/matrimonio (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-registraduria-matrimonio/

Consulte o **registro civil de casamento** (*registro civil de matrimonio*) da **Registraduría Nacional del Estado Civil** (**SCCRC**).

Forneça **um** modo de busca:

1. **`documentNumber` + `sexo`** — busca por documento (registro único)
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — busca por nome (pode retornar **`matches`**)
3. **`serial`** — busca por serial (registro único)

## O que esta API retorna

- Registro único **ou** um array **`matches`** (modo nome)
- **`documentNumber`**, **`documentType`**, nomes, **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** quando disponíveis
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- Um wrapper de resposta Verifik **assinado**

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

Use este endpoint para consultas do **registro de casamento**. A mesma integração está disponível como **`POST`** com corpo JSON. **`GET`** usa **parâmetros de consulta** conforme mostrado abaixo.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | conditional | NUIP/CC; exige **`sexo`** | `10000001` |
| `sexo` | string | conditional | Obrigatório para busca por documento ou nome (`MASCULINO` / `FEMENINO`) | `MASCULINO` |
| `serial` | string | conditional | Serial do registro de casamento | `0042012345` |
| `primerNombre` | string | conditional | Primeiro nome (modo nome) | `JUAN` |
| `primerApellido` | string | conditional | Primeiro sobrenome (modo nome) | `PEREZ` |
| `fecha` | string | conditional | Data do casamento **`DD/MM/YYYY`** (modo nome) | `20/06/2015` |
| `segundoNombre` | string | no | Segundo nome | `CARLOS` |
| `segundoApellido` | string | no | Segundo sobrenome | `GOMEZ` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/matrimonio", {
	params: {
		documentNumber: "10000001",
		sexo: "MASCULINO",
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

url = "https://api.verifik.co/v2/co/registraduria/matrimonio"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "10000001", "sexo": "MASCULINO"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "10000001",
		"firstName": "JUAN CARLOS",
		"lastName": "PEREZ GOMEZ",
		"fullName": "JUAN CARLOS PEREZ GOMEZ",
		"arrayName": ["JUAN", "CARLOS", "PEREZ", "GOMEZ"],
		"sexo": "MASCULINO",
		"serial": "0042012345",
		"oficina": "NOTARIA UNICA - BOGOTA D.C.",
		"fecha": "20/06/2015",
		"recordType": "REGISTRO CIVIL DE MATRIMONIO"
	},
	"signature": {
		"dateTime": "July 20, 2026 12:00 PM",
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
	"message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

## Recursos

- Três modos de busca: **documento**, **nome** ou **serial**
- O modo nome pode retornar **`matches`**; documento/serial retornam um único objeto
- **GET** e **POST** compartilham o mesmo handler

## Casos de uso

- Confirmar um resultado do **registro de casamento** para KYC / conformidade
- Resolver serials de casamento vinculados a um documento conhecido
- Triagem por nome quando apenas dados biográficos estão disponíveis

### Notes

- Forneça **exatamente um** modo de busca (não misture serial com campos de documento/nome).
- **Sandbox:** números de documento **`10000001`–`10000010`**; o modo nome segue os mesmos perfis sandbox que [por nome](/identity-validation/colombia/colombian-citizen-by-name).
- Problemas temporários de disponibilidade da fonte podem aparecer como **409** (`Endpoint_out_of_service`).
- Relacionado: [Cidadão por documento](/identity-validation/colombia/colombian-citizen), [Cidadão por nome](/identity-validation/colombia/colombian-citizen-by-name), [Registro civil por serial](/identity/colombia-registraduria-serial), [Certificado Registraduría](/identity/colombia-registraduria-certificate).
