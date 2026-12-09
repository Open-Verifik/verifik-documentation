# Peru — Graus SUNEDU e RENACYT do CONCYTEC

> Verifique graus universitários peruanos e o registro de pesquisadores RENACYT do CONCYTEC.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/peru-renacyt/

A consulta **RENACYT** lê graus SUNEDU e o registro de pesquisadores do CONCYTEC. Envie pelo menos um de `documentNumber` (alias `dni`), `codigoRegistro`, `orcid` ou `fullName`. Se enviar um número, `documentType` padrão é `DNI`.

## O que a chamada devolve

- Campos de grau e pesquisador
- `codigoRegistro` e `orcid` se existirem
- `fullName` e `documentNumber`

## Casos de uso

- Confirme um pesquisador antes de uma bolsa.
- Cruze um ORCID com um DNI.
- Leia o código RENACYT para um dossiê de contratação.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/pe/education/renacyt
```

Um acerto pode incluir o grau, o código RENACYT e o ORCID. Sem linha é 404 `NotFound`.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Condicional** | `12345678` | DNI ou outro número. Alias: `dni`. `documentType` padrão é `DNI`. Também `CE`, `PASAPORTE`, `PTP`. |
| `codigoRegistro` | string | **Condicional** | `REN-100` | Código de registro RENACYT. Basta sozinho. |
| `orcid` | string | **Condicional** | `0000-0002-1825-0097` | ORCID, de 10 a 30 caracteres. Basta sozinho. |
| `fullName` | string | **Condicional** | `LUCIA QUISPE` | Nome do pesquisador. Basta sozinho. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pe/education/renacyt",
  params: {
    documentType: "DNI",
    documentNumber: "12345678",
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

url = "https://api.verifik.co/v2/pe/education/renacyt"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "DNI",
    "documentNumber": "12345678",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pe/education/renacyt?documentType=DNI&documentNumber=12345678" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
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
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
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

- Envie um documento, um código RENACYT, um ORCID ou um nome.
- Números de documento usam por padrão o tipo `DNI`.
- Sem linha no registro é 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentType: "DNI"`, `documentNumber: "12345678"` | 200 com campos de grau ou pesquisador. |
| Valor obrigatório ausente | Omit every search value | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "00000000"` | 404 NotFound se nem SUNEDU nem RENACYT tiverem linha. |

401 when the bearer token is missing or rejected.
