# Colômbia — Fornecedores fictícios ou insolventes (DIAN)

> Filtre um NIT ou um nome na lista DIAN de fornecedores fictícios ou insolventes do artigo 671 do Estatuto Tributário.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-fictitious-suppliers/

A consulta de **fornecedores fictícios ou insolventes** filtra o artigo 671 da DIAN. Envie `documentNumber` (ou o alias `nit`) ou `businessName` (alias `companyName` e `fullName`). Um fornecedor listado põe `isFictitiousSupplier` em true e inclui a resolução. Uma ausência limpa continua HTTP 200 com `isFictitiousSupplier` false. Esta rota não responde 404 numa ausência limpa.

## O que a chamada devolve

- `isFictitiousSupplier` — true só se a DIAN listar o sujeito
- `resolutionNumber`, `resolutionDate` e `publicationDate` num acerto
- `matches` — vazio se nada estiver listado
- `status` — rótulo da lista ou frase de não listado

## Casos de uso

- Bloqueie um fornecedor que a DIAN marcou como fictício ou insolvente.
- Registre uma ausência limpa como 200 com a bandeira false.
- Busque por NIT ou por razão social.

---

## Referência da API

### Endpoint

```http
GET https://api.verifik.co/v2/co/dian/proveedores-ficticios
```

Num acerto, `isFictitiousSupplier` é true e `matches` traz o número da resolução, as datas e a direção seccional. Numa ausência limpa, `isFictitiousSupplier` é false. Os dois resultados são HTTP 200.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Condicional** | `900123456` | NIT ou número da pessoa, de 4 a 25 caracteres. Alias: `nit`. Obrigatório se nenhum nome for enviado. |
| `businessName` | string | **Condicional** | `INDUSTRIAS EJEMPLO SAS` | Razão ou nome comercial, de 2 a 200 caracteres. Alias: `companyName` e `fullName`. Obrigatório se nenhum número for enviado. |
| `documentType` | string | Não | `NIT` | Opcional. Valores: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/dian/proveedores-ficticios",
  params: {
    documentNumber: "900123456",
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

url = "https://api.verifik.co/v2/co/dian/proveedores-ficticios"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/dian/proveedores-ficticios?documentNumber=900123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "businessName": "PROVEEDORA EJEMPLO SAS",
    "isFictitiousSupplier": true,
    "status": "PROVEEDOR FICTICIO",
    "resolutionNumber": "RES-001",
    "article": "Art. 671 Estatuto Tributario"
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
  "message": "At least one search parameter must be provided."
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800000111",
    "isFictitiousSupplier": false,
    "status": "SIN REGISTRO EN LISTA DE PROVEEDORES FICTICIOS O INSOLVENTES",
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

- Envie um número ou um nome. Pelo menos um é obrigatório.
- Quem não está na lista é HTTP 200 com `isFictitiousSupplier` false.
- Não trate esse 200 como 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "900123456"` | 200 com isFictitiousSupplier true quando a fonte lista o sujeito. |
| Valor obrigatório ausente | Omit every search value | 409 MissingParameter se nenhum valor de busca for enviado. |
| Valor desconhecido | `documentNumber: "00000000"` | 200 com isFictitiousSupplier false. Uma ausência limpa continua HTTP 200 e não é 404. |

401 when the bearer token is missing or rejected.
