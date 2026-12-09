# Colômbia — Consulta de registro civil por serial (SCCRC)

> Localize um registro civil de nascimento colombiano pelo número de serial via GET /v2/co/registraduria/serial (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-registraduria-serial/

Localize um registro civil de **nascimento** (*registro civil de nacimiento*) da **Registraduría Nacional del Estado Civil** (**SCCRC**) usando o **serial** impresso no documento do registro.

Isso complementa [cidadão por documento](/identity-validation/colombia/colombian-citizen) e [consulta por nome](/identity-validation/colombia/colombian-citizen-by-name) quando você já possui o serial do registro civil.

## O que esta API retorna

- **`documentNumber`**, **`documentType`** — NUIP/CC quando presentes
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** quando disponíveis
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- Um wrapper de resposta Verifik **assinado**

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/serial
```

Use este endpoint quando você tem o **serial do registro civil** e precisa dos campos de identidade vinculados. A mesma integração está disponível como **`POST`** com corpo JSON. **`GET`** usa **parâmetros de consulta** conforme mostrado abaixo.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `serial` | string | yes | Serial do registro civil (até **10** dígitos; zeros à esquerda permitidos) | `0031058170` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/serial", {
	params: {
		serial: "0031058170",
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

url = "https://api.verifik.co/v2/co/registraduria/serial"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"serial": "0031058170"}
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
		"firstName": "ALIXON DAYANA",
		"lastName": "TORRES MORA",
		"fullName": "ALIXON DAYANA TORRES MORA",
		"arrayName": ["ALIXON", "DAYANA", "TORRES", "MORA"],
		"sexo": "FEMENINO",
		"serial": "0031058170",
		"oficina": "NOTARIA UNICA - BOGOTA D.C.",
		"expeditionPlace": "NOTARIA UNICA - BOGOTA D.C.",
		"fecha": "15/03/1990",
		"dateOfBirth": "15/03/1990",
		"recordType": "REGISTRO CIVIL DE NACIMIENTO"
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
	"message": "missing serial"
}
```

## Recursos

- Consulta pelo **serial** impresso no *registro civil de nacimiento*
- Resposta de registro único (não um array `matches`)
- **GET** e **POST** compartilham o mesmo handler

## Casos de uso

- Digitalizar ou validar dados de um **registro civil** físico
- Resolver NUIP/CC a partir de um serial de registro civil conhecido
- Trilhas de auditoria que armazenam serials em vez de números de documento

### Notes

- **`serial`** contém apenas dígitos (preenchimento com zeros à esquerda é aceito).
- **Serial de exemplo no sandbox:** `0031058170` (mapeia para números de documento sandbox na faixa **`10000001`–`10000010`**).
- Problemas temporários de disponibilidade da fonte podem aparecer como **409** (`Endpoint_out_of_service`).
- Relacionado: [Certificado Registraduría](/identity/colombia-registraduria-certificate), [Cidadão por nome](/identity-validation/colombia/colombian-citizen-by-name), [Registro de casamento](/identity/colombia-registraduria-matrimonio).
