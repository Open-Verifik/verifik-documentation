# Colômbia — Busca de processos SAMAI

> Busque casos administrativos públicos do SAMAI por radicado de 23 dígitos e código de corporação.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-samai-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/procesos`

Envie radicado e corporacion. page é opcional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | Radicado de 23 dígitos. Example: `11001999900020260022300`. |
| `corporacion` | `string` | Yes | — | Código de corporação, 4-12 dígitos, do catálogo SAMAI. Example: `1100103`. |
| `page` | `string` | No | — | Página de resultados. O tamanho da página é 10. |

### Example Query

```json
{
  "radicado": "11001999900020260022300",
  "corporacion": "1100103"
}
```

### Sample Responses

#### 200

Casos administrativos encontrados.

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

Nenhum registro encontrado.

```json
{
  "code": "NotFound",
  "message": "No registra información en SAMAI."
}
```

#### 409 parâmetros

Parâmetros ausentes ou inválidos.

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 consulta inválida

A fonte rejeitou a consulta.

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

Este endpoint busca casos administrativos públicos. Obtenha `corporacion` em [corporações SAMAI](/verifik-pt/legal/colombia-samai-corporaciones). A resposta inclui juízo, partes, classe, assunto, data de entrada e a marca de privado. Actuaciones não são devolvidas.

Consultas reais custam **$0.10** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/procesos
```

Uma correspondência devolve `found: true` e até 10 processos por página. Sem correspondência devolve 404.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `radicado` | string | Sim | Radicado de 23 dígitos. | `11001999900020260022300` |
| `corporacion` | string | Sim | Código de corporação de 4-12 dígitos. | `1100103` |
| `page` | string | Não | Número da página. | `1` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/procesos", {
	params: {"radicado":"11001999900020260022300","corporacion":"1100103"},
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

url = "https://api.verifik.co/v2/co/samai/procesos"
params = {"radicado":"11001999900020260022300","corporacion":"1100103"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/procesos?radicado=11001999900020260022300&corporacion=1100103" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No registra información en SAMAI."
}
```

#### 409 parâmetros

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 consulta inválida

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

| Cenário | Parâmetros | Resultado |
| --- | --- | --- |
| Exemplo | `radicado=11001999900020260022300` e `corporacion=1100103` | 200 com um caso de amostra |
| Radicado inválido | `radicado=123` | 409 `MissingParameter` |

### Observações

- `radicado` e `corporacion` são obrigatórios.
- Actuaciones não são incluídas.
- Preço: $0.10 por consulta real bem-sucedida.
- Liste os códigos em [corporações SAMAI](/verifik-pt/legal/colombia-samai-corporaciones).
