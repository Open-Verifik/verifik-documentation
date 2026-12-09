# Consultar um template de relatório

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-a-report-template/
Consulte um único template de Smart Report pelo seu ObjectId (`{id}`). Isso retorna a especificação completa do template, incluindo `sections`, `reportTheme`, `sampleData`, configurações de layout de página e referências populadas de `batchConfiguration` e `client`.

Em fluxos de trabalho headless e de IA, use este endpoint para carregar o array `sections` atual antes de chamar [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout) no modo `append` ou `edit`, buscar o `sampleData` armazenado para [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) ou inspecionar um template antes de executar uma atualização `PUT`. Por segurança e eficiência no tamanho do payload, `security.password` e `thumbnail.image` são removidos da seleção neste endpoint.

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/{id}
```

O proxy do Smart-Agent (`https://ai.verifik.co`) expõe os mesmos caminhos `/v2/...` e exige o seu próprio cabeçalho `Authorization: Bearer `.

### Cabeçalhos

| Nome          | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parâmetros

| Nome | Tipo   | Obrigatório | Descrição                             |
| ---- | ------ | ----------- | ------------------------------------- |
| `id` | string | Sim         | ObjectId do template de Smart Report. |

### Requisição

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/${id}`,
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
$id = "67c1f94b2d8a1c0012a4b301";
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id);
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

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}"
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
	id := "67c1f94b2d8a1c0012a4b301"
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-report-templates/"+id, nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Resposta

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "client": {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Acme Mobility"
    },
    "batchConfiguration": {
      "_id": "67c1f8102d8a1c0012a4b210",
      "name": "Colombia Driver Onboarding"
    },
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent"
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:35:12.000Z"
  }
}
```

#### 200 (Não encontrado)

```json
{
  "data": null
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

### Notas

- Quando o template não existe ou pertence a outro cliente, este endpoint retorna HTTP `200` com `{ "data": null }` em vez de `404`.
- `security.password` e `thumbnail.image` são excluídos do documento retornado. Para renderizar ou inspecionar a miniatura do template, use [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates)
- [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template)
- [Excluir um template de relatório](/verifik-pt/smart-reports/delete-a-report-template)
- [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample)
