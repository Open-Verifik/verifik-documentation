# Colômbia — Monitoramento de portfólios judiciais

> Crie portfólios de casos judiciais, adicione radicados ou sujeitos, execute varreduras e receba webhooks de alteração.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

Crie um portfólio e depois adicione itens. A cobrança é $0.10 por caso ativo por mês UTC.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome do portfólio. Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | Horas entre varreduras automáticas. Mínimo 1. Padrão 24. |
| `active` | `boolean` | No | — | Padrão true. Portfólios inativos não são cobrados. |

As rotas de itens usam outro corpo. Um item radicado envia type=radicado e um radicado de 20-25 dígitos. Um item subject envia type=subject, documentType e documentNumber.

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 criar

Portfólio criado.

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 varredura

Resumo da varredura.

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

Tokens de fluxo e ausência de cliente são rejeitados.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

Portfólio não encontrado para esta conta.

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 nome

Falta o nome do portfólio.

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

O monitoramento judicial acompanha um portfólio de radicados ou sujeitos. Criar um portfólio não cobra. Adicionar um caso a um portfólio ativo cobra **$0.10** pelo mês UTC atual. O mesmo caso é cobrado de novo na primeira execução do agendador de cada mês UTC seguinte. Leituras, alterações e varreduras não adicionam cobrança por chamada. Uma varredura verifica no máximo 25 casos já cobrados no mês atual. Essas rotas exigem um token de dono da conta.

### Endpoint

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

Rotas relacionadas: `GET /v2/court-monitoring/portfolios`, `GET /v2/court-monitoring/portfolios/:id`, `POST /v2/court-monitoring/portfolios/:id/items`, `GET /v2/court-monitoring/portfolios/:id/changes?since=` e `POST /v2/court-monitoring/portfolios/:id/sweep`.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `name` | string | Sim | Nome do portfólio. | `Cartera demo` |
| `scheduleHours` | number | Não | Intervalo de varredura em horas. | `24` |
| `active` | boolean | Não | Se o portfólio está ativo. | `true` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/court-monitoring/portfolios", {"name":"Cartera demo","scheduleHours":24,"active":true}, {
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

r = requests.post("https://api.verifik.co/v2/court-monitoring/portfolios", json={"name":"Cartera demo","scheduleHours":24,"active":True}, headers={"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"})
print(r.json())
```

#### cURL

```bash
curl -sS -X POST "https://api.verifik.co/v2/court-monitoring/portfolios" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Cartera demo","scheduleHours":24,"active":true}'
```

### Resposta

#### 200 criar

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 varredura

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 nome

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 item

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## Sandbox

Essas rotas de monitoramento não têm um exemplo de sandbox separado. Um token de sandbox é autenticado, mas o controlador não troca para portfólios de amostra.

### Observações

- Cobrança: $0.10 por caso ativo monitorado por mês UTC.
- Um item radicado exige 20-25 dígitos. Um item subject exige documentType e documentNumber.
- O primeiro snapshot bem-sucedido não emite alteração. Uma atuação nova posterior emite `court_monitoring.case.new_action`. Um processo novo posterior de um sujeito emite `court_monitoring.subject.new_case`.
- Uma falha da fonte é gravada e emitida como `court_monitoring.item.check_failed`, não como ausência de alteração.
- Corpo do webhook: `{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`.
- Se a cobrança mensal falhar ao adicionar itens, os itens recém-adicionados são removidos.
