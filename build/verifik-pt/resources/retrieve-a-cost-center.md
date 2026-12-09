# Consultar um centro de custo

> Consulte um centro de custo pelo id.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-cost-center/
### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Devolve um centro de custo da sua conta, com o código, o país e se está ativo.

#### cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### parâmetros de rota

#### `id`

**Tipo:** string
**Obrigatório:** Sim

O id do centro de custo devolvido na criação.

### Exemplo de solicitação

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
})
.catch((error) => {
  console.log(error);
});
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
)

print(response.json())
```

### Exemplo de resposta

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Operação Espanha",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

`data` é o [objeto centro de custo](/verifik-pt/resources/the-cost-center-object).

## Respostas de erro

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
