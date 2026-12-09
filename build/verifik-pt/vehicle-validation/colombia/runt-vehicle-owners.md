# RUNT — Proprietários do veículo por placa

> Consulte um veículo colombiano e seus registros de propriedade usando somente a placa.

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-owners/
Consulte os dados básicos de um veículo colombiano e seus registros de propriedade usando somente a placa. O serviço é indicado para verificar titularidade, integrar veículos e realizar diligência prévia.

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

A resposta inclui `plate`, `brand`, `line`, `model` e um array `owners` com identidade, período de propriedade, financiamento, gravame e registro quando disponíveis. `GET /v2/co/runt/vehiculo/owners` é um alias legado do mesmo handler; novas integrações devem usar `propietarios`.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `plate` | string | Sim | Placa colombiana com 5 a 9 caracteres alfanuméricos. | `CRL299` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/propietarios", {
	params: { plate: "CRL299" },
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

url = "https://api.verifik.co/v2/co/runt/propietarios"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
response = requests.get(url, headers=headers, params={"plate": "CRL299"})
print(response.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"plate": "CRL299",
		"brand": "CHEVROLET",
		"line": "CRUZE",
		"model": "2012",
		"owners": [
			{
				"documentIssueDate": null,
				"documentNumber": "********",
				"documentType": "CC",
				"entity": "ENTIDADE FINANCEIRA",
				"financingTime": 42.03,
				"financingType": "Prenda",
				"firstName": "PROPRIETARIO",
				"fullName": "PROPRIETARIO EXEMPLO",
				"lastName": "EXEMPLO",
				"ownerId": 10000001,
				"ownershipDuration": { "days": 23, "months": 6, "years": 8 },
				"ownershipEndDate": "2020-02-13T05:00:00.000+0000",
				"ownershipStartDate": "2011-07-21T05:00:00.000+0000",
				"pledge": "Prenda levantada",
				"registraduriaStatus": null,
				"vehicleRegistryNumber": "15514772"
			}
		]
	},
	"signature": {
		"dateTime": "September 8, 2026 11:00 PM",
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
	"message": "missing plate"
}
```

### Observações

- O código AppFeature é **`colombia_api_runt_owners`**.
- Use **`CRL299`** no sandbox.
- Os campos do proprietário podem ser `null`, e `owners` pode conter vários registros históricos.
- **`GET /v2/co/runt/vehiculo/owners`** é um alias legado do mesmo endpoint; não altera o resultado nem a cobrança.
