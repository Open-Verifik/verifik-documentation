# Atualizar um centro de custo

> Altere o nome, o código, o país ou o estado ativo de um centro de custo.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-cost-center/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

Atualiza um centro de custo. Envie só os campos que quer mudar. As solicitações já gravadas mantêm o centro que tinham.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome exibido, até 120 caracteres. |
| `code` | `string` | No | — | Novo valor do header. Letras, números, ., - e _, até 60 caracteres. Único por conta. |
| `country` | `string` | No | — | Código de país ISO-2. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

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
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

#### parâmetros de rota

#### `id`

**Tipo:** string
**Obrigatório:** Sim

O id do centro de custo.

### Exemplo de solicitação

#### cURL

```bash
curl -X PUT "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Operação Espanha","active":true}'
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "put",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  data: {
    name: "Operação Espanha",
    active: true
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

response = requests.put(
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
        "Content-Type": "application/json",
    },
    json={"name": "Operação Espanha", "active": True},
)

print(response.json())
```

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
- Body params: `name`, `code`, `country`
