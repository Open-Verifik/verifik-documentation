# Executar um Smart Report

> Execute etapas de verificação, crie um SmartBatch e um SmartReport, calcule pontuação opcional, renderize PDF/HTML, envie por e-mail aos destinatários e dispare webhooks em uma única chamada de API headless.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/run-a-smart-report/
Execute um pipeline completo de verificação e relatório em uma única requisição. `POST /v2/smart-reports/run` é o **endpoint principal de execução headless tudo-em-um** para Relatórios: ele resolve um preset (`systemKey`) ou uma `BatchConfiguration` existente (`batchConfigurationId`), valida suas entradas contra o esquema de entrada da configuração, verifica as permissões de recursos da conta, executa todas as etapas de verificação no `FeatureRunner`, cria o `SmartBatch` (`headlessRun: true`) e o `SmartReport`, calcula opcionalmente o `verificationScore`, renderiza a saída em PDF/HTML, envia e-mails opcionalmente e dispara webhooks.

Para execuções menores (até 5 linhas), a execução assume por padrão o modo síncrono (`mode: "sync"`) e retorna `200 OK` assim que concluída dentro da janela síncrona de 90 segundos. Lotes maiores ou execuções que excedem o prazo síncrono de 90 segundos mudam automaticamente para execução assíncrona e retornam `202 Accepted` com URLs de polling e download.

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/run
```

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-reports/run` autenticando-se com o seu próprio cabeçalho `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                               |
| --------------- | ---------------------- | ------------------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.                       |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`).        |

É obrigatório um JWT com escopo de cliente (`authUser.clientId`). Tokens sem `clientId` retornam `409 Conflict` (`client_context_required`). JWTs ausentes ou inválidos retornam `401 Unauthorized`.

### Corpo

| Nome                   | Tipo               | Obrigatório | Descrição |
| ---------------------- | ------------------ | ----------- | --------- |
| `systemKey`            | string             | Condicional | Identificador do preset. Sem espaços extras, máximo de `120` caracteres, padrão `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. Pelo menos um entre `systemKey` ou `batchConfigurationId` é obrigatório. |
| `batchConfigurationId` | string             | Condicional | ObjectId de uma `BatchConfiguration` existente. Pelo menos um entre `systemKey` ou `batchConfigurationId` é obrigatório. |
| `templateId`           | string             | Não         | ObjectId do template de relatório. Substitui o template preferencial na configuração ou preset. |
| `name`                 | string             | Não         | Nome de exibição personalizado para o relatório e lote gerados. Máximo de `150` caracteres. |
| `inputs`               | object ou object[] | Condicional | Objeto de entrada único ou array de objetos de entrada (`mín. 1`, `máx. 500`). Pelo menos um entre `inputs` ou `rows` é obrigatório; `inputs` tem precedência se ambos forem enviados. |
| `rows`                 | object[]           | Condicional | Array de `1` a `500` entradas de linha, formatadas como objetos planos (`{ ... }`) ou objetos de linha estruturados (`{ rowIndex, inputData }`). Pelo menos um entre `inputs` ou `rows` é obrigatório. |
| `mode`                 | string             | Não         | `"sync"` ou `"async"`. Assume `"sync"` quando a quantidade de linhas é `<= 5`, e `"async"` quando é `> 5`. Enviar `mode: "sync"` com `> 5` linhas retorna `409 Conflict` (`sync_row_limit_exceeded`). |
| `generatePdf`          | boolean            | Não         | Se deve renderizar um PDF durante a execução. Padrão `true`. Observação: se `emailTo` for informado, um PDF é renderizado mesmo quando `generatePdf` for `false`. |
| `includePdfBase64`     | boolean            | Não         | Se deve incluir o PDF codificado em base64 em `data.pdf.buffer`. Padrão `false`. |
| `pdfEngine`            | string             | Não         | Motor de renderização de PDF: `"puppeteer"` ou `"pdfkit"`. Assume a configuração do template ou `"puppeteer"`. |
| `score`                | boolean            | Não         | Se deve calcular e anexar `verificationScore`. |
| `scoreProfile`         | string             | Não         | Identificador do perfil de pontuação usado quando `score` está habilitado. Máximo de `64` caracteres. |
| `rowIndex`             | integer            | Não         | Índice da linha em base zero (`>= 0`) usado para saída em PDF/HTML/pontuação. Padrão `0`. |
| `emailTo`              | string[]           | Não         | Array de endereços de e-mail válidos dos destinatários (máx. `20`) para envio do relatório. |
| `emailSubject`         | string             | Não         | Linha de assunto personalizada do e-mail. Máximo de `250` caracteres. |
| `emailLanguage`        | string             | Não         | Idioma do template de e-mail: `"en"` ou `"es"`. Padrão `"es"`. |
| `webhookUrl`           | string             | Não         | URL de substituição de webhook `http` ou `https` por relatório. Máximo de `2048` caracteres. |
| `externalRefId`        | string             | Não         | ID de correlação fornecido pelo chamador (máx. `200` caracteres), ecoado no documento do relatório e nos payloads de webhook. |
| `createdByChannel`     | string             | Não         | Canal de origem: `"portal"`, `"api"`, `"mcp"`, `"x402"` ou `"webhook"`. Padrão `"api"`. |

#### Comportamento de execução e regras dos parâmetros

- **Resolução de destino (`systemKey` vs `batchConfigurationId`)**: Forneça um `systemKey` de preset ou um `batchConfigurationId` existente. IDs ou presets desconhecidos retornam `404 Not Found` (`batch_configuration_not_found`, `preset_not_found` ou `template_not_found`). Configurações ou presets sem etapas retornam `409 Conflict` (`preset_has_no_steps` ou `batch_configuration_has_no_steps`).
- **Permissões de recursos da conta**: Todas as etapas do preset ou da configuração de lote resolvida são verificadas em relação às permissões ativas da sua conta de cliente antes da execução. Etapas sem permissão falham com `409 Conflict` (`endpoints_not_in_account`).
- **Prazo síncrono e fallback automático**: Execuções síncronas aguardam até `90000` ms (`SYNC_DEADLINE_MS = 90s`). Se a verificação ou renderização não for concluída em 90 segundos, a API retorna automaticamente `202 Accepted` com `mode: "async"` e uma `pollUrl` para que sua integração consulte [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report) ou aguarde os webhooks.
- **E-mail aciona geração de PDF**: Definir `emailTo` garante a geração do PDF para entrega mesmo que você defina explicitamente `generatePdf: false`.

### Requisição

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const { data } = await axios.post(
    "https://api.verifik.co/v2/smart-reports/run",
    {
      systemKey: "example-preset",
      name: "Background Check - Applicant 42",
      inputs: {
        documentType: "CC",
        documentNumber: "1032386359",
      },
      mode: "sync",
      generatePdf: true,
      includePdfBase64: false,
      pdfEngine: "puppeteer",
      score: true,
      emailTo: ["compliance@example.com"],
      emailLanguage: "en",
      webhookUrl: "https://webhooks.example.com/verifik",
      externalRefId: "applicant-42",
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/smart-reports/run");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "systemKey" => "example-preset",
    "name" => "Background Check - Applicant 42",
    "inputs" => [
        "documentType" => "CC",
        "documentNumber" => "1032386359",
    ],
    "mode" => "sync",
    "generatePdf" => true,
    "includePdfBase64" => false,
    "pdfEngine" => "puppeteer",
    "score" => true,
    "emailTo" => ["compliance@example.com"],
    "emailLanguage" => "en",
    "webhookUrl" => "https://webhooks.example.com/verifik",
    "externalRefId" => "applicant-42",
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-reports/run"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
        "documentType": "CC",
        "documentNumber": "1032386359",
    },
    "mode": "sync",
    "generatePdf": True,
    "includePdfBase64": False,
    "pdfEngine": "puppeteer",
    "score": True,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "en",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42",
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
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
		"systemKey": "example-preset",
		"name":      "Background Check - Applicant 42",
		"inputs": map[string]interface{}{
			"documentType":   "CC",
			"documentNumber": "1032386359",
		},
		"mode":             "sync",
		"generatePdf":      true,
		"includePdfBase64": false,
		"pdfEngine":        "puppeteer",
		"score":            true,
		"emailTo":          []string{"compliance@example.com"},
		"emailLanguage":    "en",
		"webhookUrl":       "https://webhooks.example.com/verifik",
		"externalRefId":    "applicant-42",
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-reports/run", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, _ := http.DefaultClient.Do(req)
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "1032386359"
    },
    "mode": "sync",
    "generatePdf": true,
    "includePdfBase64": false,
    "pdfEngine": "puppeteer",
    "score": true,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "en",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42"
  }'
```

### Resposta

#### 200 OK (Síncrono)

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "sent",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "rowIndex": 0,
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "completed",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 2,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "1032386359"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {},
    "pdf": {
      "size": 148320,
      "engine": "puppeteer",
      "generationDurationMs": 1840,
      "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
      "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@example.com"],
      "subject": "Verification Report",
      "messageId": "<message-id@example.com>"
    }
  }
}
```

#### 202 Accepted (Assíncrono)

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "externalRefId": "applicant-42",
      "createdByChannel": "api"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 10,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 0,
      "rows": []
    },
    "pollUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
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

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "preset_not_found",
  "code": "preset_not_found"
}
```

#### 409

```json
{
  "message": "sync_row_limit_exceeded",
  "code": "sync_row_limit_exceeded"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### 500

```json
{
  "message": "InternalServerError",
  "code": "InternalServerError"
}
```

#### Códigos de erro

| Status | Código / Tipo de erro | Causa |
| ------ | --------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente ou inválido no cabeçalho `Authorization`. |
| `403` | `Forbidden` | Tentativa de execução compartilhada via x402; forneça o seu próprio JWT por cliente. |
| `404` | `batch_configuration_not_found` | O `batchConfigurationId` especificado não existe para o seu cliente. |
| `404` | `preset_not_found` | Não foi possível resolver o preset `systemKey` especificado. |
| `404` | `template_not_found` | O `templateId` especificado ou o template de relatório configurado não foi encontrado. |
| `409` | `MissingParameter` | A validação de esquema Joi falhou em um ou mais campos da requisição. |
| `409` | `client_context_required` | O JWT não carrega um `authUser.clientId` válido. |
| `409` | `missing_inputs` | Nem `inputs` nem `rows` foram fornecidos. |
| `409` | `max_rows_exceeded` | Mais de `500` linhas/entradas foram fornecidas. |
| `409` | `sync_row_limit_exceeded` | `mode: "sync"` foi solicitado com mais de `5` linhas. |
| `409` | `missing_required_inputs` | Uma ou mais entradas exigidas pelo esquema da configuração de lote estão ausentes. |
| `409` | `preset_has_no_steps` | O preset resolvido não tem etapas de verificação configuradas. |
| `409` | `batch_configuration_has_no_steps` | A `BatchConfiguration` de destino não tem etapas de verificação configuradas. |
| `409` | `endpoints_not_in_account` | Sua conta de cliente não possui permissões de recursos para uma ou mais etapas configuradas. |
| `409` | `row_not_found` | O `rowIndex` solicitado não existe no lote. |
| `409` | `unknown_score_profile` | O `scoreProfile` informado não é reconhecido. |
| `422` | `UnprocessableEntity` | Falha de validação do Mongoose ou conflito de chave duplicada. |
| `500` | `InternalServerError` | Erro inesperado no servidor durante a execução ou renderização. |

### Webhooks e integração MCP

- **Webhooks**: Quando `webhookUrl` é fornecido (ou configurado no preset/`BatchConfiguration`), a Verifik emite `smart_batch_report_generated` ou `smart_batch_report_generation_failed` para a geração do relatório, e `smart_batch_report_sent` ou `smart_batch_report_delivery_failed` quando o envio para `emailTo` é executado. O seu `externalRefId` é ecoado tanto no documento do relatório quanto nos eventos de webhook. Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- **Equivalente MCP**: Agentes de IA conectados via MCP podem invocar a ferramenta `smart_report_run` com os mesmos parâmetros headless. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Notas

- `data.pdf` é incluído apenas quando `generatePdf` é `true` (ou `emailTo` aciona a renderização de PDF); `data.pdf.buffer` é incluído apenas quando `includePdfBase64` é `true`.
- `data.email` é incluído apenas quando `emailTo` é fornecido; se o envio falhar, `data.email.error` contém o motivo da falha.
- `data.verificationScore` é preenchido quando `score` está habilitado.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report)
- [Baixar PDF do Smart Report](/verifik-pt/smart-reports/download-smart-report-pdf)
