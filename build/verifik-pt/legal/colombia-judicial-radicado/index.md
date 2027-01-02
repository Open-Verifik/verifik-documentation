# Colômbia — Processo judicial por radicado

> Liste cada processo da Rama Judicial registrado sob um radicado de 20-25 dígitos.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-judicial-radicado/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/radicado`

Envie um radicado de 20-25 dígitos. Filtros opcionais: onlyActive e page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | Radicado de 20-25 dígitos. Somente dígitos. Example: `11001999900120260012300`. |
| `onlyActive` | `string` | No | — | true ou false. Se true, apenas processos ativos. |
| `page` | `string` | No | — | Página de resultados. Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200

Processos registrados sob o radicado.

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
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

#### 409 fonte

Fonte indisponível.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 créditos

Créditos insuficientes.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

Este endpoint devolve cada processo registrado sob um radicado, incluindo `idProceso` e `esPrivado`. Use `idProceso` em [detalhes do processo](/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number).

Consultas reais custam **$0.10** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/radicado
```

Uma correspondência devolve `found: true`, a lista de processos e a paginação. Um radicado sem processos devolve 404.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `radicado` | string | Sim | Radicado de 20-25 dígitos. | `11001999900120260012300` |
| `onlyActive` | string | Não | true ou false. | `true` |
| `page` | string | Não | Número da página. | `1` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/radicado", {
	params: {"radicado":"11001999900120260012300"},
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

url = "https://api.verifik.co/v2/co/rama/radicado"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/radicado?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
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
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 parâmetros

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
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
| Exemplo | `radicado=11001999900120260012300` | 200 com um processo de amostra |
| Radicado inválido | `radicado=123` | 409 `MissingParameter` |

### Observações

- `radicado` deve ter 20-25 dígitos.
- Casos privados são incluídos com `esPrivado: true`.
- Preço: $0.10 por consulta real bem-sucedida.
- Abra o expediente com [detalhes do processo](/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number).
