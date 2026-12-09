# Colômbia — Certificados SENA

> Verifique formações e certificações SENA (Servicio Nacional de Aprendizaje) via GET /v2/co/sena/certificados.
> Canonical docs: https://docs.verifik.co/verifik-pt/certificates/sena-certificates/

Este endpoint retorna **formações e certificações SENA** (Servicio Nacional de Aprendizaje) de uma pessoa na Colômbia, obtidas do portal oficial de certificados digitais do SENA. Cada linha descreve o título do programa, o tipo de certificação, a data de emissão e um link para download do certificado digital quando disponível.

Use para **triagem de emprego**, **verificação de competências** e **conformidade educacional** quando este registro for permitido.

## O que esta API retorna

- Um **array de linhas de certificados** em **`data`**, com **`record`**, **`title`**, **`type`**, **`program`**, **`certificationDate`**, **`certificationSignature`**, **`certificateDownload`**
- Resposta **assinada** pela Verifik

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/co/sena/certificados
```

**GET** com **parâmetros de consulta** apenas.

Resumo: **`documentType`**, **`documentNumber`**.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | **`CC`**, **`TI`**, **`CE`**, **`PA`**, **`RC`**, **`PEP`**. |
| `documentNumber` | string | yes | Número do documento **sem** espaços ou pontuação. |

### Requisição

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/sena/certificados", {
	params: {
		documentType: "CC",
		documentNumber: "1234567890",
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

url = "https://api.verifik.co/v2/co/sena/certificados"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "1234567890"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": [
		{
			"record": "1",
			"title": "TÉCNICO EN SISTEMAS",
			"type": "TITULO",
			"program": "ANALISIS Y DESARROLLO DE SOFTWARE",
			"certificationDate": "15/06/2019",
			"certificationSignature": "SIG-EXAMPLE",
			"certificateDownload": "https://certificados.sena.edu.co/CertificadoDigital/cert-example.pdf"
		}
	],
	"signature": {
		"dateTime": "January 16, 2024 3:44 PM",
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
	"message": "documentType must be one of [CC, NIT]"
}
```

## Recursos

- **Tipos de documento**: **CC**, **TI**, **CE**, **PA**, **RC**, **PEP**
- Parâmetros de consulta **GET**
- Retorna **várias linhas** quando a pessoa tem mais de um registro SENA

## Casos de uso

- Verificação de **habilidades técnicas** e **formação profissional**
- **Due diligence** do empregador e integração de **contratados**
- **Conformidade educacional** para funções que exigem credenciais SENA

### Notas

- Quando o SENA reporta **sem certificados**, a integração pode retornar **404** (*「No se ha encontrado certificados」*).
- **Modo sandbox**: `documentNumber` **`10000001`**–**`10000010`** para amostras fixas; **`90040401`** → **404**.
- O validador aceita atualmente **CC** e **NIT** no middleware; outros tipos dependem do portal SENA.
- **Disponibilidade** do portal e **captcha** dependem do ambiente; possíveis erros **5xx**.
- Trate os resultados como **dados pessoais / educacionais** conforme a lei colombiana e suas políticas.
