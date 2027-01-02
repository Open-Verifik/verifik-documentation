# Colômbia — Publicações judiciais

> Liste publicações processuais da Rama Judicial por intervalo de datas, juízo, local, categoria ou radicado.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate e toDate são obrigatórios. Filtros opcionais: courtCode, department, city, category, radicado, page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Data inicial, YYYY-MM-DD. Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | Data final, YYYY-MM-DD. Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | Código de juízo de 12 dígitos, opcional. Example: `520013110004`. |
| `department` | `string` | No | — | Filtro opcional de departamento. Example: `NARIÑO`. |
| `city` | `string` | No | — | Filtro opcional de cidade. Example: `PASTO`. |
| `category` | `string` | No | — | Nome da categoria ou id numérico, opcional. Example: `Edictos`. |
| `radicado` | `string` | No | — | Radicado de 23 dígitos, opcional. Restringe o juízo e mantém as publicações correspondentes. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | Página de resultados. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 encontrado

Publicações encontradas.

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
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

Nenhuma publicação.

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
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
  "message": "\"fromDate\" is required"
}
```

#### 409 categoria

Categoria desconhecida.

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

Este endpoint lista publicações processuais. Cada linha pode incluir um id estável, categoria, juízo, data, links de documentos e referências de processo lidas do PDF anexo. O detalhe e o PDF são preenchidos para as primeiras 10 publicações da página.

Consultas reais custam **$0.10** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

Sem publicações, a resposta é HTTP 200 com `found: false`. Uma categoria desconhecida devolve 409 `unknown_category`.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Sim | YYYY-MM-DD. | `2026-12-01` |
| `toDate` | string | Sim | YYYY-MM-DD. | `2026-12-05` |
| `courtCode` | string | Não | Código de juízo de 12 dígitos. | `520013110004` |
| `department` | string | Não | Nome do departamento. | `NARIÑO` |
| `city` | string | Não | Nome da cidade. | `PASTO` |
| `category` | string | Não | Nome ou id da categoria. | `Edictos` |
| `radicado` | string | Não | Radicado de 23 dígitos. | `11001999900120260012300` |
| `page` | string | Não | Número da página. | `1` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/publicaciones", {
	params: {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"},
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

url = "https://api.verifik.co/v2/co/rama/publicaciones"
params = {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/publicaciones?fromDate=2026-12-01&toDate=2026-12-05&courtCode=520013110004" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200 encontrado

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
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
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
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
  "message": "\"fromDate\" is required"
}
```

#### 409 categoria

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

O sandbox devolve uma publicação de exemplo e não consulta a fonte. `fromDate` e `toDate` continuam obrigatórios.

### Observações

- As datas devem estar em YYYY-MM-DD.
- Categorias conhecidas incluem Edictos, Notificaciones por Estados, Sentencias e Traslados especiales y ordinarios.
- Um radicado de 23 dígitos pode ser enviado sem courtCode; os primeiros 12 dígitos são usados como juízo.
- Preço: $0.10 por consulta real bem-sucedida.
