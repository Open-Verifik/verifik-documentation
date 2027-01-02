# Colômbia — Agenda de audiências judiciais

> Liste a agenda de um juízo da Rama Judicial para um intervalo de datas.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-judicial-audiencias-agenda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias/agenda`

Envie fromDate, toDate e um courtCode de 12 dígitos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Data inicial, YYYY-MM-DD. Example: `2026-11-01`. |
| `toDate` | `string` | Yes | — | Data final, YYYY-MM-DD. Example: `2026-11-30`. |
| `courtCode` | `string` | Yes | — | Código de juízo de 12 dígitos. Example: `110019999001`. |
| `page` | `string` | No | — | Página de resultados. O tamanho da página é 20. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-11-01",
  "toDate": "2026-11-30",
  "courtCode": "110019999001"
}
```

### Sample Responses

#### 200 encontrado

Audiências encontradas.

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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

Nenhuma audiência.

```json
{
  "data": {
    "found": false,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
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
  "message": "\"courtCode\" is required"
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

Este endpoint lista audiências de um juízo e um intervalo de datas. Cada audiência pode incluir status, horário, sala e links públicos de acesso ou gravação quando a fonte os entrega. Os dados de contato do solicitante são omitidos. Para um único caso, use [audiências por radicado](/verifik-pt/legal/colombia-judicial-audiencias).

Consultas reais custam **$0.10** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/audiencias/agenda
```

Sem audiências, a resposta é HTTP 200 com `found: false`.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Sim | YYYY-MM-DD | `2026-11-01` |
| `toDate` | string | Sim | YYYY-MM-DD | `2026-11-30` |
| `courtCode` | string | Sim | Código de juízo de 12 dígitos. | `110019999001` |
| `page` | string | Não | Número da página. | `1` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/audiencias/agenda", {
	params: {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"},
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

url = "https://api.verifik.co/v2/co/rama/audiencias/agenda"
params = {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/audiencias/agenda?fromDate=2026-11-01&toDate=2026-11-30&courtCode=110019999001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200 encontrado

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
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
  "message": "\"courtCode\" is required"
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

O sandbox devolve uma audiência de exemplo. Os parâmetros obrigatórios de data e juízo continuam validados.

### Observações

- `courtCode` deve ter 12 dígitos.
- As datas devem estar em YYYY-MM-DD.
- Preço: $0.10 por consulta real bem-sucedida.
- Audiências de um caso: [audiências por radicado](/verifik-pt/legal/colombia-judicial-audiencias).
