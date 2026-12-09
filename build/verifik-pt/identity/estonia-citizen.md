# Estônia — Verificação de identidade e empresário individual (KYC)

> A verificação de identidade e de empresário individual de Estônia consulta uma pessoa ou empresário individual na fonte oficial deste identificador (REGKOOD). Envie esse número em `documentNumber`. Use quando o onboarding precisa do nome legal, do status de registro e dos atributos de identidade que a fonte publica.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/estonia-citizen/

A **verificação de identidade e de empresário individual de Estônia** consulta uma pessoa ou empresário individual na fonte oficial deste identificador (REGKOOD). Envie esse número em `documentNumber`. Use quando o onboarding precisa do nome legal, do status de registro e dos atributos de identidade que a fonte publica.

`documentNumber` é obrigatório. `documentType` tem o padrão `REGKOOD`. Omita-o para manter esse padrão ou envie `REGKOOD` de forma explícita.

## O que o registro devolve

- Nome legal da pessoa ou do empresário individual
- Status de registro
- Identificador consultado
- Atributos oficiais de identidade publicados pela fonte

## Casos de uso

- Confirmar um empresário individual ou uma pessoa registrada em Estônia durante o onboarding.
- Cruzar o nome legal do cadastro com o identificador oficial.
- Guardar o status de registro e os atributos de identidade que a fonte oficial publica.

---

## Referência da API

### Ponto de acesso

```http
GET https://api.verifik.co/v2/ee/citizen
```

Consulte a fonte oficial de identidade e de empresário individual de Estônia com `documentNumber`. `documentType` escolhe a família do identificador (REGKOOD). Uma resposta bem-sucedida inclui o nome legal, o status de registro, o identificador enviado e os atributos oficiais de identidade que a fonte publica. Serve para o KYC de uma pessoa ou empresário individual. O exemplo mostra esses campos. Os valores ao vivo vêm da fonte oficial.

### Cabeçalhos

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da requisição |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | Token JWT de autenticação do cliente |

### Parâmetros

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Sim** | `10000018` | Número oficial de identidade ou de contribuinte da pessoa ou do empresário individual (REGKOOD). |
| `documentType` | string | Não | `REGKOOD` | Identificador do tipo de documento. O padrão é `REGKOOD`. |

---

### Requisição

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/ee/citizen",
  params: {
    documentType: "REGKOOD",
    documentNumber: "10000018",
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

url = "https://api.verifik.co/v2/ee/citizen"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
params = {
    "documentType": "REGKOOD",
    "documentNumber": "10000018",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/ee/citizen?documentType=REGKOOD&documentNumber=10000018" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <seu_token>"
```

---

### Resposta

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "REGKOOD",
    "documentNumber": "10000018",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Tallinn",
      "postalCode": "10111",
      "country": "Estonia"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registro indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

---

### Observações

- **Formato do identificador.** O código de registro (registrikood) tem 8 dígitos. O IVA estoniano é o prefixo EE mais 9 dígitos. Envie o código de registro sem espaços.
- Identificador do tipo de documento. O padrão é `REGKOOD`.
- O rótulo de status do exemplo ilustra o campo. O registro ao vivo devolve o próprio rótulo, que pode estar no idioma local.
- Envie `documentNumber` e, quando precisar nomear a família do identificador, `documentType`. Esses são os parâmetros de cliente desta rota.
- O JSON de exemplo ilustra os campos acima. Uma chamada ao vivo devolve a ficha do registro para o identificador enviado.

---

## Testes no sandbox

Com a conta em modo sandbox, os mesmos parâmetros exercitam esta rota. A tabela descreve a resposta documentada para cada caso.

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "REGKOOD"`, `documentNumber: "10000018"` | 200 com nome legal, status, identificador e endereço ou atributos de identidade quando a fonte possui o número. |
| **Sem documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` quando `documentNumber` é omitido. |
| **Número desconhecido** | `documentNumber: "000000000"` | 404 `NotFound` quando o registro não tem ficha para esse número. |

401 quando o token bearer está ausente ou é recusado.
