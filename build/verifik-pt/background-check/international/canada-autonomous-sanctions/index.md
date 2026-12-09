# Lista consolidada de sanções autônomas do Canadá

> Consulte se uma pessoa ou organização consta em Lista consolidada de sanções autônomas do Canadá, lista publicada por o Global Affairs Canada.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/canada-autonomous-sanctions/

Consulte se uma pessoa ou organização consta em **Lista consolidada de sanções autônomas do Canadá**. O Global Affairs Canada publica esta lista para o Canadá.

O Global Affairs Canada publica a lista consolidada de pessoas e entidades designadas segundo os regulamentos de sanções autônomas do Canadá.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInCanadaAutonomousSanctions` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome listado, o tipo de entidade, o regime ou programa, as medidas, o país, os identificadores e as observações. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/canada-autonomous-sanctions
```

Uma resposta bem-sucedida devolve `data.fullName`, `data.firstName` e `data.lastName` quando a fonte separa o nome, `data.documentNumber` se você o enviou, `data.foundInCanadaAutonomousSanctions` e `data.details`. Em uma correspondência, `details` inclui o nome listado, o tipo de entidade, o regime ou programa, as medidas, o país, os identificadores e as observações. O objeto `signature` inclui `dateTime` e a mensagem `Certified by Verifik.co`. Quando `foundInCanadaAutonomousSanctions` é `false`, `details` é um objeto vazio.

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

- **Triagem de sanções:** Verifique clientes, contrapartes e beneficiários antes do cadastro ou da liberação de um pagamento.
- **Revisões de PLD/CFT:** Registre a consulta frente às medidas publicadas desta jurisdição.
- **Trilha de auditoria:** Guarde a resposta certificada no processo.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/canada-autonomous-sanctions",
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

url = "https://api.verifik.co/v2/canada-autonomous-sanctions"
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
curl -X GET "https://api.verifik.co/v2/canada-autonomous-sanctions?fullName=SAMPLE%20DESIGNATED%20NAME" \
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
    "foundInCanadaAutonomousSanctions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Canadian Consolidated Autonomous Sanctions List",
      "sourceList": "canada-autonomous-sanctions",
      "regime": "Canadian Consolidated Autonomous Sanctions List",
      "measures": [
        "Asset freeze"
      ],
      "country": "Canada",
      "identifiers": [
        "SAMPLE-ID-001"
      ],
      "remarks": "Sample match payload for this sanctions list."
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
    "foundInCanadaAutonomousSanctions": false,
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
- `foundInCanadaAutonomousSanctions` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.
