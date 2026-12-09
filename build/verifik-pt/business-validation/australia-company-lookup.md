# Austrália — Consulta ao registro empresarial (KYB)

> A consulta ao registro empresarial de Austrália verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (ABN / ACN) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/australia-company-lookup/

A **consulta ao registro empresarial de Austrália** verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (ABN / ACN) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.

`documentNumber` é obrigatório. `documentType` é opcional. Quando o enviar, use a família do identificador (por exemplo `ABN`) para distinguir países com mais de um número.

## O que o registro devolve

- Razão social
- Status de registro
- Data de constituição
- Identificador fiscal ou de registro
- Endereço registrado

## Casos de uso

- Cadastrar um fornecedor ou uma contraparte em Austrália antes do primeiro pagamento.
- Confirmar a razão social e o status de registro impressos em um contrato ou fatura.
- Reunir a data de constituição, o identificador fiscal e o endereço para um dossiê KYB.

---

## Referência da API

### Ponto de acesso

```http
GET https://api.verifik.co/v2/au/company
```

Consulte o registro oficial de empresas de Austrália com `documentNumber` e um `documentType` opcional. Uma resposta bem-sucedida inclui a razão social, o status de registro, a data de constituição, o identificador fiscal (ABN / ACN) e o endereço registrado. Use em um onboarding KYB ou na diligência de um fornecedor. O exemplo mostra esses campos. Os valores ao vivo, inclusive o texto de `status`, vêm do registro.

### Cabeçalhos

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da requisição |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | Token JWT de autenticação do cliente |

### Parâmetros

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Sim** | `51824753556` | Número oficial de registro empresarial ou identificador fiscal (ABN / ACN). |
| `documentType` | string | Não | `ABN` | Tipo de documento societário ou prefixo de registro. Exemplos aceitos: `ABN`, `ACN`. Omita-o para enviar apenas o número oficial. |

---

### Requisição

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/au/company",
  params: {
    documentType: "ABN",
    documentNumber: "51824753556",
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

url = "https://api.verifik.co/v2/au/company"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
params = {
    "documentType": "ABN",
    "documentNumber": "51824753556",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/au/company?documentType=ABN&documentNumber=51824753556" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <seu_token>"
```

---

### Resposta

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "ABN",
    "documentNumber": "51824753556",
    "businessName": "Example Pty Ltd",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "51824753556",
    "address": {
      "line1": "1 Example Street",
      "locality": "Sydney",
      "postalCode": "2000",
      "country": "Australia"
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

- **Formato do identificador.** O ABN tem 11 dígitos. O ACN tem 9 dígitos. Envie apenas dígitos, sem espaços.
- Tipo de documento societário ou prefixo de registro. Exemplos aceitos: `ABN`, `ACN`. Omita-o para enviar apenas o número oficial.
- O rótulo de status do exemplo ilustra o campo. O registro ao vivo devolve o próprio rótulo, que pode estar no idioma local.
- Envie `documentNumber` e, quando precisar nomear a família do identificador, `documentType`. Esses são os parâmetros de cliente desta rota.
- O JSON de exemplo ilustra os campos acima. Uma chamada ao vivo devolve a ficha do registro para o identificador enviado.

---

## Testes no sandbox

Com a conta em modo sandbox, os mesmos parâmetros exercitam esta rota. A tabela descreve a resposta documentada para cada caso.

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "ABN"`, `documentNumber: "51824753556"` | 200 com nome legal, status, identificador e endereço ou atributos de identidade quando a fonte possui o número. |
| **Sem documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` quando `documentNumber` é omitido. |
| **Número desconhecido** | `documentNumber: "000000000"` | 404 `NotFound` quando o registro não tem ficha para esse número. |

401 quando o token bearer está ausente ou é recusado.
