# RUNT — Carteira de motorista (Basic)

> Consulte a CNH no RUNT em /v3/co/runt/conductor. primerApellido é obrigatório. Tarifa Basic.

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-drivers-license-basic/
### Endpoint

```
GET https://api.verifik.co/v3/co/runt/conductor
```

Mesma consulta que [Premium v2](/vehicle-validation/colombia/runt-drivers-license) (`GET /v2/co/runt/conductor`), no preço **Basic** do condutor. `primerApellido` é **obrigatório** (mínimo de 2 caracteres) para todos os tipos, inclusive `TI`. Sem o campo: `409 MissingParameter`. Este endpoint não busca o sobrenome e não soma o preço do RUI.

Enviar `primerApellido` na v2 cobra este mesmo preço Basic.

| | Premium `GET /v2/co/runt/conductor` | Basic `GET /v3/co/runt/conductor` |
| --- | --- | --- |
| Sobrenome (`primerApellido`) | Opcional, exceto **`PA`**. A Verifik o encontra se você omitir. | Obrigatório para todos os tipos (mínimo de 2 caracteres). |
| Tipos de documento | `CC`, `TI`, `CE`, `PA`, `PPT` | `CC`, `TI`, `CE`, `PA`, `PPT` |
| Cobrança | Sem sobrenome: **Premium**. `TI` sem sobrenome: preço de tabela do condutor + preço de tabela do RUI (`GET /v2/co/rui`). Com sobrenome: **Basic**, o mesmo preço da v3. | Preço **Basic**. Sem consulta de sobrenome e sem preço de RUI. |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `documentType` | string | Sim | **`CC`**, **`TI`**, **`CE`**, **`PA`**, **`PPT`**. **`TI`** é a tarjeta de identidad. |
| `documentNumber` | string | Sim | Número sem espaços. |
| `primerApellido` | string | **Sim** | Primeiro sobrenome (mínimo de 2 caracteres), inclusive para `TI`. |

### Requisição

#### Node.js

```javascript
const { data } = await axios.get("https://api.verifik.co/v3/co/runt/conductor", {
	params: { documentType: "CC", documentNumber: "123456789", primerApellido: "GARCIA" },
	headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
```

#### curl (TI)

```bash
curl -G "https://api.verifik.co/v3/co/runt/conductor" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "documentType=TI" \
  --data-urlencode "documentNumber=1002003001" \
  --data-urlencode "primerApellido=EJEMPLO"
```

Valores fictícios. `primerApellido` é obrigatório. Preço Basic, sem preço de RUI.

### Resposta

```json
{
	"data": {
		"documentType": "TI",
		"documentNumber": "1002003001",
		"fullName": "ANA MARIA EJEMPLO FICTICIO",
		"driverStatus": "ACTIVO",
		"citizenStatus": "ACTIVA",
		"licenses": [
			{
				"category": "A2",
				"status": "ACTIVA",
				"dueDate": "01/06/2034",
				"expeditionDate": "01/06/2024"
			}
		]
	},
	"signature": {
		"dateTime": "January 15, 2026 12:00 PM",
		"message": "Certified by Verifik.co"
	}
}
```

Valores fictícios. Uma resposta real usa os mesmos campos do Premium v2.
