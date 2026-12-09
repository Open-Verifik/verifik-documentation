# Colômbia — Licença de segurança e saúde no trabalho (SST)

> Lê licenças de segurança e saúde no trabalho e carnês técnicos da Colômbia pelo número de identidade.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-sst-license/

A consulta de **licença SST** lê licenças de segurança no trabalho e carnês de aplicador técnico para um número de identidade colombiano. `documentNumber` é obrigatório. Um acerto lista cada licença com tipo, resolução ou número do carnê e data.

## O que a chamada devolve

- `licenses[]` com `licenseType`, resolução ou número do carnê e `issueDate`
- `totalLicenses`
- `status` e `isRegistered`

## Casos de uso

- Revise a licença SST antes de um contratado entrar na obra.
- Veja a licença de pessoa natural e o carnê técnico.
- Guarde o número da resolução no dossiê do fornecedor.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/co/sst/licencia
```

A resposta inclui `fullName`, `profession`, `totalLicenses` e `licenses`. Sem licença nem carnê é 404 `NotFound`.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Sim** | `52111222` | Número de identidade colombiano, de 5 a 15 caracteres, para ler licenças SST e carnês técnicos. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/sst/licencia",
  params: {
    documentNumber: "52111222",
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

url = "https://api.verifik.co/v2/co/sst/licencia"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "52111222",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/sst/licencia?documentNumber=52111222" \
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
    "documentNumber": "52111222",
    "fullName": "PEDRO DIAZ",
    "profession": "SEGURIDAD Y SALUD EN EL TRABAJO (SST)",
    "status": "VIGENTE",
    "isRegistered": true,
    "totalLicenses": 1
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
  "message": "\"documentNumber\" is required"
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

- `documentNumber` é obrigatório.
- Uma identidade sem licença SST nem carnê técnico é HTTP 404.
- `documentType` opcional aceita `CC`, `CE`, `TI`, `PEP` ou `PPT`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "52111222"` | 200 com uma ou mais licenças. |
| Valor obrigatório ausente | Omit `documentNumber` | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "000000000"` | 404 NotFound se nenhuma fonte tiver linha. |

401 when the bearer token is missing or rejected.
