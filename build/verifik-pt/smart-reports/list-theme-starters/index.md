# Listar temas iniciais

> Obtenha templates iniciais de Smart Report com temas integrados prontos para pré-visualizar ou clonar em templates personalizados

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-theme-starters/
Obtenha os templates iniciais com tema integrados da Verifik, opcionalmente filtrados por `theme`. Cada modelo inicial inclui `sections`, `reportTheme`, `sampleData`, propriedades de layout de página e cores pré-configuradas para que você possa lançar designs de relatório prontos para produção sem montar árvores de seções do zero.

Em fluxos de onboarding headless e agentes de IA, chame este endpoint para escolher um ponto de partida visual selecionado, pré-visualizá-lo imediatamente via [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html), personalizar cores da marca ou logotipos e salvar o seu próprio template editável via [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template).

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

O proxy do Smart-Agent (`https://ai.verifik.co`) expõe os mesmos caminhos `/v2/...` e exige o seu próprio cabeçalho `Authorization: Bearer `.

### Cabeçalhos

| Nome          | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parâmetros

| Nome    | Tipo   | Obrigatório | Descrição                                                                                                                                                     |
| ------- | ------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme` | string | Não         | Filtro opcional de tema: `"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"` ou `"smart_enroll_v2"` (alias de `"light_cards"`; recomenda-se usar o canônico `"light_cards"`). |

### Requisição

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards");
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

url = "https://api.verifik.co/v2/smart-report-templates/theme-starters"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers, params={"theme": "light_cards"})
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
	url := "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Resposta

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
      }
    }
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

#### 409

```json
{
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

### Notas

- `"smart_enroll_v2"` é aceito como alias para `"light_cards"`, embora seja recomendado filtrar pelo ID de tema canônico `"light_cards"`.
- Os itens iniciais retornados aqui trazem `type: "System"` para referência. Ao salvar uma cópia personalizada via [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template), envie apenas seu `name` e os campos de design (`sections`, `reportTheme`, `sampleData`, cores e configurações de PDF).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Listar perfis de pontuação](/verifik-pt/smart-reports/list-score-profiles)
