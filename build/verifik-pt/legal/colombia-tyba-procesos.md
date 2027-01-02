# Colômbia — Busca de processos TYBA

> Busque processos judiciais TYBA por tipo e número de documento, com detalhe opcional da página.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-tyba-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/tyba/procesos`

Envie documentType e documentNumber. Opcionais: page, includeDetail, radicado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, NIT, CE, TI, PA, RC, PEP ou PPT. |
| `documentNumber` | `string` | Yes | — | Número do documento, máximo de 15 caracteres. Example: `10000001`. |
| `page` | `string` | No | — | Página de resultados. Cada página tem até 100 linhas. |
| `includeDetail` | `string` | No | — | true ou false. Se true, envie também radicado para carregar partes e atos. |
| `radicado` | `string` | No | — | Radicado de 23 dígitos presente na página pedida. Example: `05001999900020060014800`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200 encontrado

Processos encontrados.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 detalhe

includeDetail devolveu partes e atos.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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

Nenhum processo nesta página.

```json
{
  "data": {
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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

Parâmetros ausentes ou inválidos.

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

#### 409 fonte

Fonte indisponível.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

Este endpoint devolve uma página de processos TYBA para um documento. Linhas privadas são incluídas com `private: true` e não podem ser abertas para detalhe. Quando `includeDetail=true` e `radicado` é uma linha pública dessa página, a resposta também inclui partes e atos. Se esse radicado estiver ausente ou for privado, `detail` é null.

Consultas reais custam **$0.15** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/tyba/procesos
```

Uma página sem linhas devolve HTTP 200 com `found: false`. Resultados grandes podem ocupar muitas páginas; peça uma página por vez.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `documentType` | string | Sim | CC, NIT, CE, TI, PA, RC, PEP ou PPT. | `CC` |
| `documentNumber` | string | Sim | Máximo de 15 caracteres. | `10000001` |
| `page` | string | Não | Número da página. | `1` |
| `includeDetail` | string | Não | true ou false. | `true` |
| `radicado` | string | Condicional | Obrigatório quando includeDetail é true. | `05001999900020060014800` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/tyba/procesos", {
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

url = "https://api.verifik.co/v2/co/rama/tyba/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/tyba/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200 encontrado

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 detalhe

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
}
```

#### 409 fonte

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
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

O sandbox devolve um processo público de exemplo e deixa `detail` como null, mesmo com `includeDetail=true`.

### Observações

- `documentType` deve ser CC, NIT, CE, TI, PA, RC, PEP ou PPT.
- `documentNumber` aceita no máximo 15 caracteres.
- Preço: $0.15 por consulta real bem-sucedida.
