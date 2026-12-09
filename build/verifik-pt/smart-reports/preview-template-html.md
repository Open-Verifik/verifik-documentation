# Pré-visualizar HTML do template

> Renderize um template de Smart Report em HTML na memória sem salvar no banco de dados nem iniciar o Chromium

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/preview-template-html/
Renderize qualquer definição de template de Smart Report em um documento HTML autônomo completamente em memória. Nenhum registro de banco de dados é criado ou atualizado, e o Chromium não é iniciado durante a renderização de pré-visualização, mantendo os tempos de resposta rápidos para editores interativos de templates, verificações de CI e ciclos de design com IA.

Em pipelines headless e de IA, use este endpoint para iterar sobre `sections`, `reportTheme`, margens e configurações de pontuação de verificação (`score`, `scoreProfile`, `scoreScale`) antes de persistir o template com [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) ou [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template). Se você renderizar um template com tema ou pontuação sem fornecer `steps` ou `results` dentro de `sampleData`, o renderizador injeta automaticamente dados sintéticos de exemplo de motorista para que sua pré-visualização fique completa.

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

O proxy do Smart-Agent (`https://ai.verifik.co`) expõe os mesmos caminhos `/v2/...` e exige o seu próprio cabeçalho `Authorization: Bearer `.

### Cabeçalhos

| Nome          | Valor                  |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Corpo

Este endpoint aceita auxiliares de pré-visualização/pontuação além de todos os campos públicos de design de template (`sections`, `reportTheme`, `sampleData`, `margins`, `pageSize`, `orientation`, `pdfEngine`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `logo`, `header`, `footer`, `legend`, `termsAndConditions`, `watermark`, `showPageNumbers`, `customFonts`, etc.).

| Nome            | Tipo            | Obrigatório | Descrição                                                                                                                                    |
| --------------- | --------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | string          | Não         | Título opcional do relatório exibido no cabeçalho/metadados da pré-visualização.                                                             |
| `preview`       | boolean         | Não         | Alternador do modo de pré-visualização. O padrão é `true`.                                                                                   |
| `score`         | boolean         | Não         | Habilita o cálculo da pontuação de verificação e inclui `verificationScore` na resposta.                                                     |
| `scoreProfile`  | string          | Não         | ID do perfil de pontuação de [Listar perfis de pontuação](/verifik-pt/smart-reports/list-score-profiles). Máximo de `64` caracteres.           |
| `scoreScale`    | string          | Não         | Escala de exibição da pontuação: `"unit"` ou `"percent"`. Auxiliar de pré-visualização de nível superior; salve em `reportTheme.scoreScale` ao persistir. |
| `themeTokens`   | object          | Não         | Substituições de tokens de tema personalizados. Auxiliar de pré-visualização de nível superior; salve em `reportTheme.tokens` ao persistir.  |
| `scoreSettings` | object          | Não         | Configurações de apresentação da pontuação. Auxiliar de pré-visualização de nível superior; salve em `reportTheme` (`scoreEnabled`, `scoreProfile`) ao persistir. |
| `sections`      | object[]        | Não         | Array de blocos `ReportSection` a renderizar.                                                                                                |
| `reportTheme`   | string / object | Não         | ID da predefinição de tema (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) ou objeto completo de configuração `reportTheme`. |
| `sampleData`    | object          | Não         | Payload de verificação de exemplo (`inputData`, `results`, `batchName`, `rowIndex`). Se omitido em pré-visualizações com tema ou pontuação, um exemplo sintético de motorista é injetado. |
| `pageSize`      | string          | Não         | `"A4"`, `"Letter"` ou `"Legal"`. O padrão é `"A4"`.                                                                                          |
| `orientation`   | string          | Não         | `"portrait"` ou `"landscape"`. O padrão é `"portrait"`.                                                                                      |
| `margins`       | object          | Não         | Objeto de margens `` `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }` ``.                                                              |

### Requisição

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/preview-html",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        name: "Driver Background Preview",
        preview: true,
        score: true,
        scoreProfile: "cabify_driver",
        scoreScale: "percent",
        pageSize: "A4",
        orientation: "portrait",
        margins: { top: 40, right: 40, bottom: 40, left: 40 },
        reportTheme: "light_cards",
        sections: [
          {
            id: "sec-score",
            type: "scoreGauge",
            order: 0,
            label: "Overall Score",
          },
          {
            id: "sec-breakdown",
            type: "categoryBreakdown",
            order: 1,
            label: "Category Breakdown",
          },
        ],
      }),
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$payload = [
    "name" => "Driver Background Preview",
    "preview" => true,
    "score" => true,
    "scoreProfile" => "cabify_driver",
    "scoreScale" => "percent",
    "pageSize" => "A4",
    "orientation" => "portrait",
    "margins" => ["top" => 40, "right" => 40, "bottom" => 40, "left" => 40],
    "reportTheme" => "light_cards",
    "sections" => [
        ["id" => "sec-score", "type" => "scoreGauge", "order" => 0, "label" => "Overall Score"],
        ["id" => "sec-breakdown", "type" => "categoryBreakdown", "order" => 1, "label" => "Category Breakdown"],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/preview-html");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

echo curl_exec($ch);
curl_close($ch);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/preview-html"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Driver Background Preview",
    "preview": True,
    "score": True,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "pageSize": "A4",
    "orientation": "portrait",
    "margins": {"top": 40, "right": 40, "bottom": 40, "left": 40},
    "reportTheme": "light_cards",
    "sections": [
        {"id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score"},
        {"id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown"},
    ],
}

r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]interface{}{
		"name":         "Driver Background Preview",
		"preview":      true,
		"score":        true,
		"scoreProfile": "cabify_driver",
		"scoreScale":   "percent",
		"pageSize":     "A4",
		"orientation":  "portrait",
		"margins":      map[string]int{"top": 40, "right": 40, "bottom": 40, "left": 40},
		"reportTheme":  "light_cards",
		"sections": []map[string]interface{}{
			{"id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score"},
			{"id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown"},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/preview-html", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates/preview-html" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Driver Background Preview",
    "preview": true,
    "score": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "pageSize": "A4",
    "orientation": "portrait",
    "margins": { "top": 40, "right": 40, "bottom": 40, "left": 40 },
    "reportTheme": "light_cards",
    "sections": [
      { "id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score" },
      { "id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown" }
    ]
  }'
```

### Resposta

#### 200

```json
{
  "data": {
    "html": "<!DOCTYPE html><html><head><meta charset=\"utf-8\" />...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
    }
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

### Notas

- `verificationScore` é incluído em `data` apenas quando a pontuação de verificação está ativa (`score: true` ou habilitada em `reportTheme`).
- Como este endpoint renderiza puramente em memória sem escrita no banco de dados nem inicialização do Chromium, é ideal para iteração rápida de layout antes de chamar [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample) para inspeção final da paginação do PDF.
- Ao persistir um design pré-visualizado via [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) ou [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template), coloque os auxiliares de pré-visualização de nível superior (`scoreScale`, `themeTokens`, `scoreSettings`) dentro de `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar perfis de pontuação](/verifik-pt/smart-reports/list-score-profiles)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
- [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)
