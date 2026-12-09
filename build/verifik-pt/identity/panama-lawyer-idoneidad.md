# Panamá — Idoneidade de advogado

> Verifique o número de idoneidade de um advogado no Panamá.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/panama-lawyer-idoneidad/

A consulta de **idoneidade de advogado** lê o certificado da ordem panamenha pelo número. Envie `idoneidad` ou o alias `licenseNumber` com 1 a 10 dígitos. `issueDate` opcional usa `DD-MM-YYYY`. Sem número é 409 `MissingParameter`.

## O que a chamada devolve

- Número de idoneidade e nome
- `status`

## Casos de uso

- Confirme um advogado antes de uma petição.
- Cruze a data de emissão se a tiver.
- Rejeite uma idoneidade não numérica.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

Um acerto inclui o nome, o número de idoneidade e o estado. Um número desconhecido é 404 `NotFound`.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | string | **Condicional** | `12345` | Número de idoneidade do advogado, de 1 a 10 dígitos. Alias: `licenseNumber`. Um dos dois é obrigatório. |
| `issueDate` | string | Não | `01-02-2010` | Data de emissão opcional em `DD-MM-YYYY`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pa/lawyer/idoneidad",
  params: {
    idoneidad: "12345",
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

url = "https://api.verifik.co/v2/pa/lawyer/idoneidad"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "idoneidad": "12345",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pa/lawyer/idoneidad?idoneidad=12345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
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
  "message": "idoneidad or licenseNumber is required."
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

- Envie `idoneidad` ou `licenseNumber`.
- Só dígitos, de 1 a 10.
- Números desconhecidos são 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `idoneidad: "12345"` | 200 com o registro do advogado. |
| Valor obrigatório ausente | Omit `idoneidad` and `licenseNumber` | 409 MissingParameter. |
| Valor desconhecido | `idoneidad: "999999"` | 404 NotFound se o número for desconhecido. |

401 when the bearer token is missing or rejected.
