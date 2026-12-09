# Lista — Endereços de ransomware ransomwhe.re

> Filtre um endereço na lista de endereços de ransomware da ransomwhe.re. Ponha o endereço em fullName.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/ransomwhere-crypto-addresses/

Filtre um endereço na lista de endereços de ransomware da ransomwhe.re. Ponha o endereço em fullName.

## O que a chamada devolve

- `foundInCryptoRansomwhere`
- `details` numa correspondência
- `fullName`

## Casos de uso

- Filtre antes de pagar ou admitir.
- Trate uma bandeira false como um 200 limpo.
- Envie um nome, ou tipo e número.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/crypto/ransomwhere
```

Uma correspondência põe `foundInCryptoRansomwhere` em true e preenche `details`. Quem não está na lista é HTTP 200 com `foundInCryptoRansomwhere` false e `details` vazio.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | string | **Condicional** | `SAMPLE NAME` | Nome ou, numa lista de carteiras, o endereço. Basta sozinho. |
| `documentType` | string | **Condicional** | `CPF` | Obrigatório com `documentNumber` se omitir `fullName`. Um CPF sem nome também exige `dateOfBirth`. |
| `documentNumber` | string | **Condicional** | `12345678901` | Identificador de pelo menos 5 caracteres, com `documentType`, se omitir `fullName`. |
| `dateOfBirth` | string | **Condicional** | `1990-01-15` | Obrigatória para CPF, CI, CCPA, DUI ou CCUY se omitir `fullName`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/crypto/ransomwhere",
  params: {
    fullName: "bc1qexampleaddress000000000000000000000",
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

url = "https://api.verifik.co/v2/crypto/ransomwhere"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "fullName": "bc1qexampleaddress000000000000000000000",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/crypto/ransomwhere?fullName=bc1qexampleaddress000000000000000000000" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "fullName": "bc1qexampleaddress000000000000000000000",
    "foundInCryptoRansomwhere": true,
    "details": {
      "listName": "Watchlist — ransomwhe.re ransomware addresses"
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
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoRansomwhere": false,
    "details": {}
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

- Envie `fullName`, ou `documentType` e `documentNumber`.
- Quem não está listado é HTTP 200 com `foundInCryptoRansomwhere` false.
- Um CPF sem nome também exige `dateOfBirth`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `fullName: "bc1qexampleaddress000000000000000000000"` | 200 com foundInCryptoRansomwhere true se a lista coincidir. |
| Valor obrigatório ausente | Omit fullName and the document pair | 409 se faltarem fullName e o par de documento. |
| Valor desconhecido | `fullName: "CLEAN SAMPLE"` | 200 com foundInCryptoRansomwhere false se o sujeito simplesmente não estiver. |

401 when the bearer token is missing or rejected.
