# RUNT — Veículo por VIN

> Consulta histórico e dados técnicos do veículo no RUNT Colômbia usando o VIN.

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-vin/
## O que a API retorna?

- Seguradora e tipo de apólices (Responsabilidade Civil Contratual ou Extracontratual, não compreensiva / todo risco).

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-vin
```

Envie o **`vin`** na **query** para obter o **histórico ampliado e o relatório técnico** do veículo no **RUNT** colombiano. Útil quando não há placa ou para conferir identidade do veículo em vistorias.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `vin` | string | Sim | VIN de **17 caracteres** (sem espaços; conforme cadastro no RUNT). |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/vehicle-by-vin", {
	params: { vin: "JTEBH9FJ7DK091425" },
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

url = "https://api.verifik.co/v2/co/runt/vehicle-by-vin"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"vin": "JTEBH9FJ7DK091425"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"informacionGeneral": {
			"estadoDelVehiculo": "ACTIVO",
			"marca": "TOYOTA",
			"linea": "PRADO",
			"modelo": "2013",
			"noVin": "JTEBH9FJ7DK091425",
			"noPlaca": "NET603",
			"organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
		},
		"vin": "JTEBH9FJ7DK091425"
	},
	"signature": {
		"message": "Certified by Verifik.co",
		"dateTime": "October 10, 2025 8:12 PM"
	},
	"id": "BJ24Z"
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
	"message": "missing vin"
}
```

### Observações

- O **VIN** é o identificador alfanumérico de **17 caracteres** do veículo.
- A resposta pode incluir blocos como informações gerais, SOAT e histórico de inspeção, conforme retorno do **RUNT**.
- **`ACTIVO`** indica veículo com registro válido (exemplo).
