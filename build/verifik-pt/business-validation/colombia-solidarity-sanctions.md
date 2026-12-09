# Colômbia — Sanções do setor solidário

> Lê sanções da Supersolidaria para uma cooperativa ou pessoa. Uma ausência limpa é HTTP 200 com isSanctioned false.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-solidarity-sanctions/

A consulta de **sanções solidárias** lê o boletim de sancionados da Supersolidaria. Envie um número ou um nome. `isSanctioned` é true só se houver sanção. Uma ausência limpa é HTTP 200 com `isSanctioned` false, `sanctionsCount` 0 e estado `SIN SANCIONES REGISTRADAS`. Esta rota não responde 404 nessa ausência.

## O que a chamada devolve

- `isSanctioned` e `sanctionsCount`
- `status`
- `matches`

## Casos de uso

- Filtre uma cooperativa antes de financiá-la.
- Registre uma checagem limpa como 200.
- Busque por NIT ou pelo nome sancionado.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

Um acerto inclui `sanctionsCount` e `matches`. Uma ausência limpa é HTTP 200 com `isSanctioned` false.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Condicional** | `900123456` | NIT ou número. Alias `nit`. |
| `businessName` | string | **Condicional** | `EJEMPLO SAS` | Nome. Alias `companyName` e `fullName`. |
| `documentType` | string | Não | `NIT` | Opcional: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/supersolidaria/sanciones",
  params: {
    documentNumber: "900555111",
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

url = "https://api.verifik.co/v2/co/supersolidaria/sanciones"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900555111",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/supersolidaria/sanciones?documentNumber=900555111" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
    "matches": []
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

- Uma ausência limpa é HTTP 200 com `isSanctioned` false.
- Envie pelo menos um valor de busca.
- Não mapeie esse 200 para 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "900555111"` | 200 com isSanctioned true num acerto. |
| Valor obrigatório ausente | Omit number and name | 409 se nenhum valor for enviado. |
| Valor desconhecido | `documentNumber: "800000111"` | 200 com isSanctioned false. A ausência limpa não é 404. |

401 when the bearer token is missing or rejected.
