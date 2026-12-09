# Listar respostas simuladas

> Liste os endpoints do catálogo que possuem respostas simuladas de sandbox preparadas para o design de templates de Smart Report

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-simulated-responses/
Liste os endpoints do catálogo da Verifik que possuem respostas simuladas de sandbox pré-construídas no inventário de design de templates. Filtre por `country` ou consulta de busca (`q`) para descobrir os identificadores `code` dos endpoints e as `inputs` esperadas.

Em construtores de relatórios headless e pipelines de agentes de IA, use este endpoint de descoberta de catálogo para selecionar conjuntos de dados simulados realistas sem executar consultas reais faturáveis nem manipular dados pessoais (PII) de produção. Passe qualquer `code` retornado para [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response) para obter payloads de exemplo para [Inspecionar dados de exemplo](/verifik-pt/smart-reports/introspect-sample-data), [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout) ou [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html).

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

O proxy do Smart-Agent (`https://ai.verifik.co`) expõe os mesmos caminhos `/v2/...` e exige o seu próprio cabeçalho `Authorization: Bearer `.

### Cabeçalhos

| Nome          | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parâmetros

| Nome      | Tipo   | Obrigatório | Descrição                                                           |
| --------- | ------ | ----------- | ------------------------------------------------------------------- |
| `country` | string | Não         | Filtra endpoints simulados por país.                                |
| `q`       | string | Não         | Texto de busca para filtrar endpoints por nome, código ou metadados. |

### Requisição

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    country: "Colombia",
    q: "cedula",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$query = http_build_query([
    "country" => "Colombia",
    "q" => "cedula",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses?" . $query);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/simulated-responses"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "Colombia",
    "q": "cedula",
}

r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula"
	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Resposta

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": ["documentType", "documentNumber"],
        "hasExample": true
      }
    ]
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

### Notas

- Consultar respostas simuladas não executa consultas reais de catálogo e não consome créditos.
- Use o `code` de cada item com [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response) para buscar payloads completos `dataSample` e `emptySample`.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response)
- [Inspecionar dados de exemplo](/verifik-pt/smart-reports/introspect-sample-data)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
