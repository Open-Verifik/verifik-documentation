# Listar perfis de pontuação

> Liste os perfis de pontuação de verificação disponíveis para templates e pré-visualizações de Smart Report

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-score-profiles/
Liste todos os perfis de pontuação de verificação suportados que podem ser anexados a um template de Smart Report (`reportTheme.scoreProfile`) ou passados para [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) (`scoreProfile`).

Em interfaces de configuração headless e fluxos de trabalho de agentes de IA, consulte este endpoint antes de habilitar a pontuação para que sua aplicação valide os identificadores de `scoreProfile` dinamicamente e evite erros `409` (`unknown_score_profile`) durante a pré-visualização HTML ou renderização de relatórios. Os perfis disponíveis cobrem fluxos de motoristas, identidade, empresas, frotas, veículos, crédito, saúde e biometria:

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```

O proxy do Smart-Agent (`https://ai.verifik.co`) expõe os mesmos caminhos `/v2/...` e exige o seu próprio cabeçalho `Authorization: Bearer `.

### Cabeçalhos

| Nome          | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parâmetros

Nenhum parâmetro de consulta ou de caminho é obrigatório.

### Requisição

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/score-profiles",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/score-profiles");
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

url = "https://api.verifik.co/v2/smart-report-templates/score-profiles"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers)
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-report-templates/score-profiles", nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/score-profiles" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Resposta

#### 200

```json
{
  "data": [
    { "id": "cabify_driver", "name": "Cabify Driver" },
    { "id": "kyc", "name": "KYC" },
    { "id": "kyb", "name": "KYB" },
    { "id": "fleet", "name": "Fleet" },
    { "id": "vehicle_purchase", "name": "Vehicle Purchase" },
    { "id": "identity_lookup", "name": "Identity Lookup" },
    { "id": "background_check", "name": "Background Check" },
    { "id": "lending", "name": "Lending" },
    { "id": "healthcare_professional", "name": "Healthcare Professional" },
    { "id": "biometrics", "name": "Biometrics" }
  ]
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

- Use o valor de `id` retornado em `reportTheme.scoreProfile` ao criar ou atualizar um template, ou como `scoreProfile` em [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html).
- Enviar um `scoreProfile` não reconhecido para `POST /v2/smart-report-templates/preview-html` retorna `409` (`unknown_score_profile`).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Listar temas iniciais](/verifik-pt/smart-reports/list-theme-starters)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)
