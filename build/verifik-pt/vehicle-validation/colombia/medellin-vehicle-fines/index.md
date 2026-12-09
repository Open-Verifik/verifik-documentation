# 🇨🇴 Medellín - Multas de trânsito

> Consulte multas e comparendos locais para veículos em Medellín via GET /v2/co/medellin/vehicle/fines.

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/medellin-vehicle-fines/
### Endpoint

```
https://api.verifik.co/v2/co/medellin/vehicle/fines
```

Este serviço retorna **multas e comparendos locais** para uma placa em **Medellín, Colômbia**, incluindo infrações, valores e infratores quando disponíveis. Use para **conformidade municipal**, **gestão de frota** e **due diligence** limitada aos registros de mobilidade de Medellín.

Campos típicos: **`plate`**, **`informacionComparendo`**, **`valorTotalAdeudado`** e arrays relacionados.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `plate` | string | Yes | Placa (5–8 caracteres), sem espaços ou pontos. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/medellin/vehicle/fines", {
  params: { plate: "ABC10001" },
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

url = "https://api.verifik.co/v2/co/medellin/vehicle/fines"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC10001"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "plate": "ABC10001",
    "informacionComparendo": [
      {
        "numeroComparendo": "MDL202400000001",
        "placa": "ABC10001",
        "fecha": "15/01/2024",
        "valor": 180000,
        "estado": "Pendiente",
        "codigoInfraccion": "C29",
        "descripcionInfraccion": "Transitar en sitios prohibidos."
      }
    ],
    "valorTotalAdeudado": 180000,
    "valorTotalPago": 0
  },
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
  "message": "\"plate\" is required"
}
```

### Notas

- **Sandbox:** placas **`ABC10001`**–**`ABC10010`** retornam fixtures fixos; **`ERR404`** → **404**.
- Cobre **somente Medellín**; para SIMIT nacional veja [SIMIT - Multas](/vehicle-validation/colombia/simit-fines).
- A **disponibilidade** do portal municipal pode variar; indisponibilidades podem retornar erros **5xx**.
