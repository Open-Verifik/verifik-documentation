# Colômbia — Licenças COPNIA por documento

> Consulte matrículas profissionais do COPNIA (Consejo Profesional Nacional de Ingeniería) por documento via GET /v2/co/copnia.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-copnia/

A Verifik consulta o **COPNIA** (*Consejo Profesional Nacional de Ingeniería*) com **`documentType`** e **`documentNumber`**. A fonte ao vivo é o portal de Certificado de Vigência do COPNIA. Use este endpoint para **contratação**, **credenciamento** e **conformidade** de engenheiros na Colômbia.

## O que a API retorna

- Campos de **identidade**: `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName`, `arrayName`
- **`licenses[]`** — matrículas profissionais encontradas para essa pessoa
- Cada licença pode incluir **`licenseNumber`**, **`licenseStatus`**, **`licenseType`**, **`profession`**, **`resolutionDate`**, **`resolutionNumber`**
- Resposta Verifik **assinada**

### Endpoint

```
GET https://api.verifik.co/v2/co/copnia
```

Envie **`documentType`** e **`documentNumber`** como **query**. O handler devolve a pessoa e um array `licenses`. Os campos de detalhe (`licenseStatus`, `licenseType`, `resolutionDate`, `resolutionNumber`) são hidratados para no máximo **10** licenças; as demais linhas mantêm apenas `licenseNumber` e `profession`.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | Sim | Um de **`CC`**, **`CE`**, **`PA`**, **`PEP`**, **`PE`**, **`PPT`**, **`TI`**, **`NIT`**. | `CC` |
| `documentNumber` | string | Sim | Número do documento sem espaços ou pontuação (mínimo **5** caracteres). | `80176161` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/copnia", {
	params: {
		documentType: "CC",
		documentNumber: "80176161",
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

url = "https://api.verifik.co/v2/co/copnia"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "80176161"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"arrayName": ["HENRY", "ANDRES", "CASTANEDA", "ACOSTA"],
		"documentNumber": "80176161",
		"documentType": "CC",
		"firstName": "HENRY ANDRES",
		"fullName": "HENRY ANDRES CASTANEDA ACOSTA",
		"lastName": "CASTANEDA ACOSTA",
		"licenses": [
			{
				"licenseNumber": "091132-0839078 CNDC",
				"licenseStatus": "VIGENTE",
				"licenseType": "MATRICULA PROFESIONAL",
				"profession": "INGENIERIA DE SOFTWARE",
				"resolutionDate": "2026-07-27",
				"resolutionNumber": "RN2026NALA032094"
			}
		]
	},
	"signature": {
		"dateTime": "September 15, 2026 9:00 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "ABCDE"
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
	"message": "documentType must be one of [CC, CE, PA, PEP, PE, PPT, TI, NIT]"
}
```

## Recursos

- Tipos aceitos: **CC**, **CE**, **PA**, **PEP**, **PE**, **PPT**, **TI**, **NIT**
- Apenas **GET** com parâmetros de consulta
- O **sandbox** devolve um payload no formato COPNIA para documentos de teste
- Respostas **assinadas**, cobradas como feature híbrida `apiRequest`

## Casos de uso

- **Contratação** e credenciamento de engenheiros
- **Conformidade** antes de adjudicar contratos
- **Onboarding** quando a matrícula COPNIA é exigida

### Observações

- Exemplo sandbox: **`CC` / `80176161`**. A licença sandbox é **`091132-0839078 CNDC`**.
- No máximo **10** licenças são hidratadas. As linhas extras mantêm `licenseNumber` e `profession`. Falha de detalhe é silenciosa (a linha da lista permanece).
- Falha de sessão ou da fonte pode devolver **`409`** com `timeout_data_source`.
- Trate a resposta como **dado pessoal sensível**.
- Para uma matrícula única, use [COPNIA por licença](/verifik-pt/legal/colombia-copnia-license).
