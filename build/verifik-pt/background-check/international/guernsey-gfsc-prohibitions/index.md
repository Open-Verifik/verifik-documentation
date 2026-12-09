# Proibições e diretores inabilitados da FSC de Guernsey

> Consulte se uma pessoa ou organização consta em Proibições e diretores inabilitados da FSC de Guernsey, lista publicada por a Comissão de Serviços Financeiros de Guernsey.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/guernsey-gfsc-prohibitions/

Consulte se uma pessoa ou organização consta em **Proibições e diretores inabilitados da FSC de Guernsey**. A Comissão de Serviços Financeiros de Guernsey publica esta lista para Guernsey.

A Comissão de Serviços Financeiros de Guernsey publica ordens de proibição e diretores inabilitados para atuar em funções reguladas.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInGuernseyGfscProhibitions` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome da pessoa, a autoridade, o status de inabilitação e as datas pertinentes. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/guernsey-gfsc-prohibitions
```

Uma resposta bem-sucedida devolve `data.fullName`, `data.firstName` e `data.lastName` quando a fonte separa o nome, `data.documentNumber` se você o enviou, `data.foundInGuernseyGfscProhibitions` e `data.details`. Em uma correspondência, `details` inclui o nome da pessoa, a autoridade, o status de inabilitação e as datas pertinentes. O objeto `signature` inclui `dateTime` e a mensagem `Certified by Verifik.co`. Quando `foundInGuernseyGfscProhibitions` é `false`, `details` é um objeto vazio.

### Headers

| Nome          | Valor              | Descrição              |
| ------------- | ------------------ | ---------------------- |
| Content-Type  | `application/json` | Formato da solicitação |
| Accept        | `application/json` | Formato da resposta    |
| Authorization | `Bearer <token>`   | JWT da Verifik         |

### Parameters

| Parâmetro        | Tipo   | Obrigatório | Exemplo                  | Descrição                                                                                                       |
| ---------------- | ------ | ----------- | ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `fullName`       | string | Condicional | `SAMPLE DESIGNATED NAME` | Nome legal completo da pessoa ou denominação da organização. Obrigatório quando `documentNumber` não é enviado. |
| `documentNumber` | string | Condicional | `A1234567`               | Número de identificação ou de registro societário, sem espaços. Obrigatório quando `fullName` não é enviado.    |

### Casos de uso

- **Triagem de diretores:** Consulte um diretor ou administrador neste registro de inabilitações.
- **Cadastro societário:** Use o resultado antes de uma nomeação ao conselho ou da constituição de uma sociedade.
- **Registro:** Guarde a resposta certificada no processo societário.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/guernsey-gfsc-prohibitions",
  params: {
    fullName: "SAMPLE DESIGNATED NAME",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <seu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/guernsey-gfsc-prohibitions"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
params = {
    "fullName": "SAMPLE DESIGNATED NAME",
}

response = requests.get(url, headers=headers, params=params)
response.raise_for_status()
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/guernsey-gfsc-prohibitions?fullName=SAMPLE%20DESIGNATED%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <seu_token>"
```

### Response

#### 200 (Correspondência)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInGuernseyGfscProhibitions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Guernsey FSC Prohibitions and Disqualified Directors",
      "sourceList": "guernsey-gfsc-prohibitions",
      "authority": "the Guernsey Financial Services Commission",
      "status": "Disqualified",
      "fromDate": "2024-01-01",
      "toDate": "2029-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInGuernseyGfscProhibitions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetros ausentes)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

### Notes

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInGuernseyGfscProhibitions` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.
