# Atualizar um Smart Report

> Atualize campos de um registro SmartReport existente, incluindo nome, status, snapshots, metadados, resumo de pontuação ou configurações de webhook.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/update-a-smart-report/
Atualize um `SmartReport` existente pertencente ao cliente autenticado. Envie apenas os campos que deseja modificar; os campos omitidos na requisição permanecem inalterados.

Se o ID do relatório não existir ou pertencer a outro cliente, o endpoint retorna `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`).

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-reports/{id}` usando o seu próprio cabeçalho `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                        |
| --------------- | ---------------------- | ------------------------------------------------ |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.                |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome | Tipo   | Obrigatório | Descrição |
| ---- | ------ | ----------- | --------- |
| `id` | string | **Sim**     | ObjectId do `SmartReport` a atualizar. |

### Corpo

Todos os campos do corpo são opcionais; forneça apenas os atributos que deseja atualizar.

| Nome                       | Tipo             | Obrigatório | Descrição |
| -------------------------- | ---------------- | ----------- | --------- |
| `name`                     | string           | Não         | Nome de exibição do relatório. |
| `status`                   | string           | Não         | Status do relatório: `"draft"`, `"generating"`, `"generated"`, `"sent"` ou `"failed"`. |
| `pdfUrl`                   | string           | Não         | URL armazenada para o artefato PDF gerado. |
| `pdfSize`                  | number           | Não         | Tamanho do PDF gerado em bytes. |
| `htmlSnapshot`             | string           | Não         | Snapshot HTML salvo do relatório renderizado. |
| `pageCount`                | number           | Não         | Contagem de páginas do PDF gerado. |
| `pdfEngine`                | string           | Não         | Motor de renderização: `"pdfkit"` ou `"puppeteer"`. |
| `generatedAt`              | string           | Não         | Carimbo de data/hora ISO 8601 de quando o relatório foi gerado. |
| `generationDurationMs`     | number           | Não         | Duração da geração do PDF em milissegundos. |
| `dataSnapshot`             | object           | Não         | Snapshot da linha ou dos dados de entrada usados para o relatório. |
| `externalRefId`            | string           | Não         | Identificador de correlação do chamador. |
| `webhookUrl`               | string           | Não         | URL de substituição de webhook `http` ou `https` por relatório. |
| `rowIndex`                 | number           | Não         | Índice da linha em base zero associado a este relatório. |
| `createdByChannel`         | string           | Não         | Canal de origem: `"portal"`, `"api"`, `"mcp"`, `"x402"` ou `"webhook"`. |
| `verificationScoreSummary` | object           | Não         | Metadados de resumo da pontuação de verificação. |
| `error`                    | object ou string | Não         | Payload ou mensagem de erro registrada para estados com falha. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const { data } = await axios.put(
    `https://api.verifik.co/v2/smart-reports/${id}`,
    {
      name: "Background Check - Applicant 42 (Reviewed)",
      externalRefId: "applicant-42-v2",
      webhookUrl: "https://webhooks.example.com/verifik",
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
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "name" => "Background Check - Applicant 42 (Reviewed)",
    "externalRefId" => "applicant-42-v2",
    "webhookUrl" => "https://webhooks.example.com/verifik",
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

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Background Check - Applicant 42 (Reviewed)",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
}

response = requests.put(url, json=payload, headers=headers)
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
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	body, _ := json.Marshal(map[string]interface{}{
		"name":          "Background Check - Applicant 42 (Reviewed)",
		"externalRefId": "applicant-42-v2",
		"webhookUrl":    "https://webhooks.example.com/verifik",
	})

	req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/smart-reports/"+id, bytes.NewReader(body))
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
curl -X PUT "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Background Check - Applicant 42 (Reviewed)",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik"
  }'
```

### Resposta

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

### Webhooks e integração MCP

- Atualizar `webhookUrl` ou `externalRefId` atualiza a URL de callback de destino e o ID de correlação usados por chamadas subsequentes de [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf) e [Enviar Smart Report por e-mail](/verifik-pt/smart-reports/send-smart-report-email). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- Para inspecionar o registro atualizado ou executar operações headless de relatório por meio de um agente de IA, veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Notas

- Atualizar um `SmartReport` modifica apenas os campos armazenados no relatório; isso não regenera automaticamente um PDF nem envia e-mails. Chame [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf) ou [Enviar Smart Report por e-mail](/verifik-pt/smart-reports/send-smart-report-email) quando quiser renderizar novamente ou enviar.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report)
- [Excluir um Smart Report](/verifik-pt/smart-reports/delete-a-smart-report)
