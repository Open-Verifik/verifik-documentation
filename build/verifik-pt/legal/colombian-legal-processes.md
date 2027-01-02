# 🇨🇴 Colômbia — Processos judiciais

> Liste processos judiciais colombianos por documento ou pelo nome da parte, com filtros opcionais de juízo e atividade.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Busque processos da Rama Judicial com um de dois grupos: documentType + documentNumber, ou name + personType.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC ou NIT. Obrigatório com documentNumber. |
| `documentNumber` | `string` | Conditional | — | Número do documento ou NIT. Obrigatório com documentType. Example: `10000001`. |
| `name` | `string` | Conditional | — | Nome da parte, mínimo de 3 caracteres. Obrigatório com personType. Não envie com o grupo de documento. Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | nat para pessoa natural, jur para pessoa jurídica. Obrigatório com name. |
| `courtCode` | `string` | No | — | Filtro opcional por código do juízo. Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true ou false. Se true, apenas processos ativos. |
| `page` | `string` | No | — | Página de resultados. Somente dígitos. Example: `1`. |
| `activeWithinDays` | `string` | No | — | Mantém processos cuja última atuação ocorreu nesses dias. Example: `30`. |

Envie documentType + documentNumber, ou name + personType. Filtros opcionais: courtCode, onlyActive, page, activeWithinDays.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

Processos encontrados.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 vazio

Nenhuma correspondência. A lista está vazia.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 parâmetros

Parâmetros ausentes, misturados ou inválidos.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 nome

Não foi possível resolver o nome da parte a partir do documento.

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 amplo demais

O nome corresponde a mais registros do que a busca judicial devolve.

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

Este endpoint lista processos judiciais de uma pessoa ou empresa. Use o grupo de documento quando tiver CC ou NIT. Use o grupo de nome quando já souber o nome da parte. Siga com `idProceso` ou `llaveProceso` em [detalhes do processo](/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number).

Consultas reais custam **$0.30** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

## Opções de entrada

Envie apenas um grupo de opções. Não combine os grupos na mesma solicitação.

### Opção A: documento

- `documentType`: `CC` ou `NIT`
- `documentNumber`

### Opção B: nome

- `name` (mínimo de 3 caracteres)
- `personType`: `nat` ou `jur`

### Filtros opcionais, válidos com qualquer uma das opções

- `courtCode`, `onlyActive`, `page`, `activeWithinDays`

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

Uma chamada bem-sucedida devolve o sujeito consultado, a lista de processos e a paginação. Uma lista vazia continua sendo HTTP 200. Se o documento não puder ser resolvido para um nome, a API devolve 409 `name_lookup_failed` em vez de uma lista vazia.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `documentType` | string | Condicional | CC ou NIT. Use com documentNumber. | `CC` |
| `documentNumber` | string | Condicional | Número do documento da opção A. | `10000001` |
| `name` | string | Condicional | Nome da parte na opção B, mínimo de 3 caracteres. | `Mateo Verifik` |
| `personType` | string | Condicional | nat ou jur. Obrigatório com name. | `nat` |
| `courtCode` | string | Não | Filtro opcional de juízo. | `110019999001` |
| `onlyActive` | string | Não | true ou false. | `true` |
| `page` | string | Não | Número da página. | `1` |
| `activeWithinDays` | string | Não | Janela em dias da última atuação. | `30` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 vazio

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 parâmetros

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 nome

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 amplo demais

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 fonte

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 tempo

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 créditos

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

Um token de sandbox devolve o exemplo abaixo e não desconta créditos. A validação da solicitação continua valendo.

| Cenário | Parâmetros | Resultado |
| --- | --- | --- |
| Lista de exemplo | `documentType=CC` e `documentNumber=10000001` | 200 com lista de amostra |
| Grupo de nome | `name=Mateo Verifik` e `personType=nat` | 200 de exemplo |
| Sem grupo | Omita os dois grupos | 409 `MissingParameter` |

### Observações

- Envie apenas um grupo de entrada. Misturar documento e nome devolve 409.
- `documentType` deve ser `CC` ou `NIT`.
- Sem correspondência, a resposta é HTTP 200 com `list: []`.
- Use `idProceso` em [detalhes do processo](/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number).
- Preço: $0.30 por consulta real bem-sucedida.
