# Obter HTML do Smart Report

> Obtenha o HTML renderizado do relatório, os dados da linha do lote e a pontuação de verificação opcional dentro de um envelope JSON.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-smart-report-html/
Obtenha o HTML renderizado de um `SmartReport`, juntamente com seus campos vinculados `batchId`, `templateId`, `rowIndex`, `verificationScore` opcional e o payload correspondente de `row` (`rowIndex`, `status`, `inputData`, `results`, `errors`).

**Importante**: Este endpoint responde com `Content-Type: application/json` e retorna a string HTML dentro de `data.html`, **não** como um documento `text/html` bruto.

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-reports/{id}/html` usando o seu próprio cabeçalho `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                        |
| --------------- | ---------------------- | ------------------------------------------------ |
| `Accept`        | `application/json`     | Formato de resposta em envelope JSON.            |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome           | Localização | Tipo    | Obrigatório | Descrição |
| -------------- | ----------- | ------- | ----------- | --------- |
| `id`           | path        | string  | **Sim**     | ObjectId do `SmartReport`. |
| `rowIndex`     | query       | integer | Não         | Índice da linha em base zero (`>= 0`). |
| `preview`      | query       | boolean | Não         | Renderiza em modo de pré-visualização quando `true`. |
| `score`        | query       | boolean | Não         | Se deve calcular e incluir `verificationScore` em `data`. |
| `scoreProfile` | query       | string  | Não         | Identificador do perfil de pontuação usado quando `score` está habilitado (máximo de `64` caracteres). |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const { data } = await axios.get(`https://api.verifik.co/v2/smart-reports/${id}/html`, {
    params: {
      rowIndex: 0,
      preview: false,
      score: true,
    },
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
  });

  console.log({
    reportId: data.data.reportId,
    htmlLength: data.data.html.length,
    rowStatus: data.data.row?.status,
  });
};

run();
```

#### PHP

```php
<?php
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$query = http_build_query([
    "rowIndex" => 0,
    "preview" => "false",
    "score" => "true",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/html?" . $query);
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

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/html"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "rowIndex": 0,
    "preview": False,
    "score": True,
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
)

func main() {
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	params := url.Values{}
	params.Set("rowIndex", "0")
	params.Set("preview", "false")
	params.Set("score", "true")

	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-reports/"+id+"/html?"+params.Encode(), nil)
	req.Header.Set("Accept", "application/json")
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
curl -X GET "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html?rowIndex=0&preview=false&score=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Resposta

#### 200 OK

```json
{
  "data": {
    "reportId": "6801a2b3c4d5e6f7a8b9c0d1",
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "templateId": "6801a2b3c4d5e6f7a8b9c0d2",
    "rowIndex": 0,
    "html": "<!DOCTYPE html><html><head><meta charset=\"utf-8\" /></head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "results": {},
      "errors": []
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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### Códigos de erro

| Status | Código / Tipo de erro | Causa |
| ------ | --------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente ou inválido. |
| `403` | `Forbidden` | Tentativa de execução compartilhada via x402; use o seu próprio JWT por cliente. |
| `404` | `not_found` | O ID do relatório não existe ou pertence a outro cliente. |
| `404` | `template_not_found` | O template vinculado não foi encontrado. |
| `409` | `MissingParameter` | A validação Joi falhou nos parâmetros de consulta ou de caminho. |
| `409` | `row_not_found` | O `rowIndex` solicitado não existe no lote. |
| `409` | `unknown_score_profile` | O `scoreProfile` informado não é reconhecido. |
| `422` | `UnprocessableEntity` | Erro de validação do Mongoose. |

### Webhooks e integração MCP

- **Equivalente MCP**: Agentes de IA podem obter o HTML renderizado do relatório e a estrutura da linha por meio da ferramenta MCP `smart_report_get_html`. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).
- **Webhooks**: O caminho `htmlUrl` (`/v2/smart-reports/{id}/html`) é incluído nas respostas de [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report), [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report) e [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).

### Notas

- Como a resposta HTTP utiliza `application/json`, extraia `data.html` do payload JSON antes de incorporá-lo em uma webview, iframe ou renderizador de PDF.
- `data.verificationScore` está presente quando `score=true` é enviado.
- `data.row` é `null` caso nenhum objeto de linha do lote esteja anexado para o contexto.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf)
- [Baixar PDF do Smart Report](/verifik-pt/smart-reports/download-smart-report-pdf)
