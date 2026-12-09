# SIMIT - Resoluções

> Serviço de resoluções de infrações de trânsito SIMIT

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/simit-resolutions/
### Endpoint

```
https://api.verifik.co/v2/co/simit/resoluciones
```

O serviço de Resoluções do SIMIT fornece acesso a informações detalhadas sobre resoluções de infrações de trânsito de uma pessoa ou empresa específica na Colômbia. Este serviço retorna dados como o nome do infrator, o status da resolução, a data da resolução e o valor devido.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `documentType` | string | Sim | Tipo de documento. Parâmetros válidos: `CC`, `PA`, `CE`, `TI`, `RC`. |
| `documentNumber` | string | Sim | Número do documento a ser consultado, sem espaços ou pontos. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/resoluciones", {
  params: {
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/simit/resoluciones"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "March 3, 2022 4:09 PM"}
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
  "message": "missing documentType. missing documentNumber"
}
```

### Observações

- As Resoluções do SIMIT são decisões oficiais sobre infrações de trânsito.
- O status "Pendiente de pago" indica que a resolução está pendente de pagamento.
- Os números de resolução são usados para rastrear decisões administrativas específicas.
- Os valores são informados em pesos colombianos (COP).
