# Colômbia — Matrícula de engenharia elétrica e mecânica

> Verifica a matrícula profissional de engenharia elétrica, mecânica e afins na Colômbia por cédula, número da licença ou nome.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-electrical-mechanical-license/

A consulta de **matrícula de engenharia elétrica e mecânica** lê o Consejo Profesional Nacional de Ingenierías Eléctrica, Mecánica y Profesiones Afines. Envie `documentNumber`, `licenseNumber` ou `fullName`. A resposta inclui a licença, a especialidade, o estado e se o conselho reporta sanções.

## O que a chamada devolve

- `licenseNumber` e `specialty`
- `status`, por exemplo VIGENTE
- `isRegistered` e `hasSanctions`
- `registrations` se a pessoa tiver mais de uma linha

## Casos de uso

- Confirme um engenheiro elétrico ou mecânico antes da obra.
- Leia sanções disciplinares junto da licença.
- Cruze o nome do contrato com a linha do conselho.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/co/consejo-profesional
```

Uma correspondência inclui `fullName`, `licenseNumber`, `specialty`, `status`, `isRegistered` e `hasSanctions`. Se o conselho não tiver linha, a API responde 404 `NotFound`.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Condicional** | `80123456` | Número de identidade colombiano, de 5 a 15 caracteres. `documentType` pode ser `CC`, `CE`, `TI`, `PEP` ou `PPT`. |
| `licenseNumber` | string | **Condicional** | `AN205-27910` | Matrícula profissional, por exemplo AN205-27910. Basta sozinha. |
| `fullName` | string | **Condicional** | `ANA PEREZ` | Nome ou sobrenomes do engenheiro, de 3 a 160 caracteres. Basta sozinho. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/consejo-profesional",
  params: {
    documentNumber: "80123456",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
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

url = "https://api.verifik.co/v2/co/consejo-profesional"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "80123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/consejo-profesional?documentNumber=80123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80123456",
    "fullName": "ANA MARIA PEREZ",
    "licenseNumber": "AN205-27910",
    "specialty": "INGENIERIA ELECTRICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "At least one of documentNumber, licenseNumber, or fullName must be provided."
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

#### 500 (Fonte indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### Notas

- Envie pelo menos um de `documentNumber`, `licenseNumber` ou `fullName`.
- Uma linha ausente no conselho é HTTP 404, não um 200 vazio.
- `documentType` é opcional.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "80123456"` | 200 com licença, especialidade e bandeira de sanção. |
| Valor obrigatório ausente | Omit every search value | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "000000000"` | 404 NotFound se o conselho não tiver linha. |

401 when the bearer token is missing or rejected.
