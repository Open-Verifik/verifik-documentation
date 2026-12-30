# API de uso

> Quantidade de requisições e custo da sua conta por dia, mês, endpoint, país ou centro de custo, além da disponibilidade mensal do SmartCheck. Consultar o uso não gasta créditos.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/usage/

A API de uso retorna quantas requisições sua conta fez, quantas tiveram sucesso e quanto custaram. Você pode agrupar os totais por dia, mês, endpoint, país ou [centro de custo](/verifik-pt/resources/cost-centers) e baixar o mesmo relatório em CSV. Um segundo endpoint retorna a disponibilidade mensal do SmartCheck em relação à sua meta.

Para associar um centro de custo a essas requisições antes de ler o relatório, siga [Vincular centros de custo ao seu consumo](/verifik-pt/resources/cost-centers#link-cost-centers-to-your-consumption).

- As chamadas a estes endpoints **não gastam créditos**.
- Cada conta pode fazer **60 requisições por minuto** somando os dois endpoints.
- As datas estão em **UTC**. Um relatório cobre no máximo **12 meses**.

## Obter uso

### Endpoint

```
GET https://api.verifik.co/v2/usage
```

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Autorização | `Bearer <token>`   |

### Parâmetros

| Nome         | Tipo    | Obrigatório | Descrição                                                                                                                               |
| ------------ | ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `startDate`  | string  | No       | Início do período em ISO 8601. O padrão é 30 dias antes de `endDate`.                                                                       |
| `endDate`    | string  | No       | Fim do período em ISO 8601. O padrão é agora. O período não pode passar de 12 meses.                                                   |
| `groupBy`    | string  | No       | `day`, `month`, `endpoint`, `country` ou `costCenter`. Omita para receber linhas de requisições paginadas em vez de grupos.                      |
| `costCenter` | string  | No       | Id do centro de custo, ou `none` para requisições sem centro de custo.                                                                             |
| `status`     | string  | No       | `ok`, `failed`, or `timed-out`.                                                                                                           |
| `page`       | number  | No       | Número da página, começando em 1.                                                                                                               |
| `limit`      | number  | No       | Itens por página. Grupos: padrão 100, até 500. Linhas de requisições (sem `groupBy`): padrão 50, até 100.                                        |
| `format`     | string  | No       | `json` (padrão) ou `csv`. Respostas CSV são enviadas como arquivo anexo.                                                                   |

`country` é o código ISO-2 do endpoint chamado (`/v2/co/...` é `CO`). Endpoints sem país, como os de biometria, ficam agrupados em `null`.

### Requisição

#### cURL

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "startDate=2026-08-01T00:00:00Z" \
  --data-urlencode "endDate=2026-09-30T23:59:59Z" \
  --data-urlencode "groupBy=month"
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/usage", {
	headers: { Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
	params: {
		startDate: "2026-08-01T00:00:00Z",
		endDate: "2026-09-30T23:59:59Z",
		groupBy: "month",
	},
});

console.log(data.data.totals);
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/usage",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={
        "startDate": "2026-08-01T00:00:00Z",
        "endDate": "2026-09-30T23:59:59Z",
        "groupBy": "month",
    },
)

print(response.json()["data"]["totals"])
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/usage', [
  'headers' => ['Authorization' => 'Bearer ' . getenv('VERIFIK_TOKEN')],
  'query' => [
    'startDate' => '2026-08-01T00:00:00Z',
    'endDate' => '2026-09-30T23:59:59Z',
    'groupBy' => 'month',
  ],
]);

echo $response->getBody();
```

### Resposta

#### 200

```json
{
	"data": {
		"startDate": "2026-08-01T00:00:00.000Z",
		"endDate": "2026-09-30T23:59:59.000Z",
		"groupBy": "month",
		"source": "apiRequests",
		"totals": { "totalRequests": 1075, "ok": 790, "failed": 285, "timedOut": 0, "costUSD": 240.75 },
		"groups": [
			{ "key": "2026-08", "totalRequests": 324, "ok": 210, "failed": 114, "timedOut": 0, "costUSD": 56.6 },
			{ "key": "2026-09", "totalRequests": 751, "ok": 580, "failed": 171, "timedOut": 0, "costUSD": 184.15 }
		],
		"page": 1,
		"limit": 100,
		"totalGroups": 2,
		"pages": 1
	}
}
```

#### 409

```json
{
	"code": "Conflict",
	"message": "date_range_exceeds_12_months"
}
```

#### 429

```json
{
	"code": "TooManyRequests",
	"message": "Usage API allows 60 requests per minute"
}
```

### Campos da resposta

| Campo                | Descrição                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`             | `apiRequests` quando os números vêm dos logs de requisições. `credits` quando o período não tem logs e os totais vêm do seu registro de cobrança. |
| `totals`             | Somas de todo o período.                                                                                                                          |
| `groups[].key`       | Valor do grupo: data, mês, caminho do endpoint, país ISO-2 ou id do centro de custo.                                                                    |
| `groups[].ok`        | Requisições que retornaram um resultado.                                                                                                                    |
| `groups[].failed`    | Requisições que retornaram erro, incluindo entrada inválida e registros não encontrados.                                                                     |
| `groups[].timedOut`  | Requisições que esgotaram o tempo na fonte.                                                                                                             |
| `groups[].costUSD`   | Valor cobrado. Só requisições bem-sucedidas são cobradas, portanto falhas e tempos esgotados não somam nada aqui.                                            |
| `groups[].costCenterCode`, `costCenterName` | Presente quando `groupBy=costCenter`.                                                                                           |

Quando `source` é `credits`, detalhes como `failed` e `timedOut` podem ser zero, porque o registro de cobrança só guarda chamadas cobradas.

### Exportação CSV

Adicione `format=csv` para baixar os mesmos grupos em arquivo:

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "groupBy=costCenter" \
  --data-urlencode "format=csv" \
  -o usage.csv
```

```
costCenter,costCenterCode,costCenterName,totalRequests,ok,failed,timedOut,costUSD
6acfbd5792451bac5d0a7eac,SPAIN-OPS,Spain operations,751,580,171,0,184.15
,,,42,30,12,0,8.4
```

A última linha reúne as requisições sem centro de custo. Sem `groupBy`, o CSV tem uma linha por requisição com `createdAt`, `endpoint`, `code`, `status`, `statusCode`, `country`, `costCenter`, `cost` e `duration`. Células que começam com `=`, `+`, `-` ou `@` recebem o prefixo `'` para que planilhas não as executem como fórmulas.

### Cabeçalhos de limite de requisições

Toda resposta dos endpoints de uso desta página (`/v2/usage…`) inclui `X-RateLimit-Limit`, `X-RateLimit-Remaining` e `X-RateLimit-Reset` (segundos Unix). Um `429` desses endpoints também inclui `Retry-After` em segundos. Outros endpoints da Verifik não enviam esses cabeçalhos em todas as respostas.

## Obter disponibilidade mensal

### Endpoint

```
GET https://api.verifik.co/v2/usage/availability
```

Retorna a disponibilidade do SmartCheck da sua conta por mês calendário (UTC), com detalhamento por serviço. O mês atual vem marcado como `partial: true` e é atualizado ao longo do mês.

### Parâmetros

| Nome     | Tipo   | Obrigatório | Descrição                                             |
| -------- | ------ | -------- | ------------------------------------------------------- |
| `months` | number | No       | Quantos meses retornar, de 1 a 12. O padrão é 6.      |
| `code`   | string | No       | Limita o detalhamento a um código de serviço.                |

### Como a disponibilidade é medida

Disponibilidade é a parcela de requisições que o serviço respondeu:

```
availability = successes / (successes + serviceFailures)
```

- **Sucessos** são requisições que retornaram um resultado.
- **Falhas do serviço** são tempos esgotados, erros `5xx`, respostas `408` e `504`, e `Endpoint_out_of_service`.
- **Erros do cliente** (parâmetros inválidos, registros não encontrados, erros de autenticação e outras respostas `4xx`) aparecem em `clientErrors` e ficam **fora** do cálculo.

`met` compara o mês com `target`. É `null` em um mês sem requisições mensuráveis.

### Requisição

```bash
curl -G "https://api.verifik.co/v2/usage/availability" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "months=3"
```

### Resposta

```json
{
	"data": {
		"target": 0.95,
		"months": [
			{
				"month": "2026-09",
				"partial": false,
				"successes": 580,
				"serviceFailures": 47,
				"clientErrors": 124,
				"sli": 0.92504,
				"met": false,
				"services": [
					{
						"code": "colombia_api_military_situation",
						"name": "Colombia — Military service status",
						"successes": 114,
						"serviceFailures": 2,
						"clientErrors": 17,
						"sli": 0.98276
					}
				]
			}
		]
	}
}
```

Os mesmos números aparecem no painel do cliente em [Status Check](https://ai.verifik.co/smart-monitor/status-check). Veja no [acordo de nível de serviço](/verifik-pt/legal/service-level-agreement) os compromissos usados como referência. A meta de referência do smartCHECK publicada nesse acordo é **90%**. O campo `target` é o valor configurado para a conta.

A forma de cobrança dos créditos, incluindo o parâmetro `includeCost=true` em consultas elegíveis, está descrita na [política de cobrança e consumo de créditos](/verifik-pt/legal/billing-policy#include-cost).
