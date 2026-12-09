# Criar um centro de custo

> Crie um centro de custo com um nome exibido, um código único e um país ISO-2.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-cost-center/
### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

Cria um centro de custo na sua conta. Gerir centros de custo não consome créditos.

#### cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### parâmetros do corpo

#### `name`

**Tipo:** string
**Obrigatório:** Sim

Nome exibido, até 120 caracteres.

#### `code`

**Tipo:** string
**Obrigatório:** Sim

Valor que você enviará em `x-cost-center`. Letras, números, `.`, `-` e `_`, até 60 caracteres. Único por conta.

#### `country`

**Tipo:** string
**Obrigatório:** Sim

Código de país ISO-2, por exemplo `ES`.

#### `active`

**Tipo:** boolean
**Obrigatório:** Não

Padrão `true`.

### Exemplo de solicitação

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/cost-centers" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Operação Espanha","code":"SPAIN-OPS","country":"ES"}'
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "post",
  url: "https://api.verifik.co/v2/cost-centers",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  data: {
    name: "Operação Espanha",
    code: "SPAIN-OPS",
    country: "ES"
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

response = requests.post(
    "https://api.verifik.co/v2/cost-centers",
    headers={
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
        "Content-Type": "application/json",
    },
    json={"name": "Operação Espanha", "code": "SPAIN-OPS", "country": "ES"},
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

`data` é o novo [objeto centro de custo](/verifik-pt/resources/the-cost-center-object).

## Respostas de erro

Um código que já existe na conta:

```json
{
  "message": "cost_center_code_taken",
  "code": "Conflict"
}
```

Um campo ausente ou inválido, como `name`, `code` ou `country`:

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```
