# Baixar amostra do template

> Renderize um template do Smart Report para um arquivo PDF binário para download usando dados de exemplo ou HTML personalizado

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/download-template-sample/
Renderize um template salvo do Smart Report (`{id}`) em um arquivo PDF binário e transmita-o diretamente na resposta HTTP (`Content-Type: application/pdf`). Você pode fornecer `sampleData` no corpo da requisição, omiti-lo para usar o `sampleData` salvo no template ou enviar `printHtml` pré-renderizado.

Em pipelines headless e suítes de verificação de CI, use este endpoint após iterar com [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) para inspecionar a paginação real do Chromium ou PDFKit, fontes personalizadas, marcas d'água, cabeçalhos/rodapés e margens da página em disco antes de promover o template para execuções do `SmartBatch` em produção. São aceitos corpos de requisição JSON de até `64MB`.

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

O proxy do Smart-Agent (`https://ai.verifik.co`) expõe os mesmos caminhos `/v2/...` e exige seu próprio cabeçalho `Authorization: Bearer `.

### Cabeçalhos

| Nome          | Valor                    |
| ------------- | ------------------------ |
| Content-Type  | `application/json`       |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

Observação: em uma resposta `200`, o servidor retorna `Content-Type: application/pdf` com `Content-Disposition: attachment; filename="SmartReport_TemplateSample_<id>.pdf"`. Respostas de erro (`401`, `404`, `409`) retornam JSON.

### Parâmetros

| Nome | Tipo   | Obrigatório | Descrição                             |
| ---- | ------ | ----------- | ------------------------------------- |
| `id` | string | Sim         | ObjectId do template do Smart Report. |

### Corpo

Aceita payloads JSON de até `64MB`. Todos os campos do corpo são opcionais.

| Nome         | Tipo   | Obrigatório | Descrição                                                                                                              |
| ------------ | ------ | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| `sampleData` | object | Não         | Payload de exemplo (`inputData`, `results`, `batchName`, `rowIndex`). Usa `template.sampleData` se omitido.            |
| `printHtml`  | string | Não         | String HTML pré-renderizada opcional para renderizar diretamente em PDF.                                               |

### Requisição

Como uma resposta bem-sucedida retorna bytes binários brutos de PDF em vez de JSON, configure seu cliente HTTP para saída binária (`responseType: "arraybuffer"` / `Buffer` no Node.js, bytes brutos da resposta em PHP/Python/Go ou `-o sample.pdf` no cURL).

#### Node.js

```javascript
const fs = require("fs");
const axios = require("axios");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await axios.post(
    `https://api.verifik.co/v2/smart-report-templates/${id}/download-sample`,
    {
      sampleData: {
        batchName: "Driver Onboarding Sample",
        rowIndex: 0,
        inputData: {
          documentType: "CC",
          documentNumber: "1020304050",
        },
        results: {
          identity: {
            fullName: "Mateo Rojas",
            status: "active",
          },
        },
      },
    },
    {
      responseType: "arraybuffer",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  const pdfBuffer = Buffer.from(res.data);
  fs.writeFileSync("sample.pdf", pdfBuffer);
  console.log(`Saved sample.pdf (${pdfBuffer.length} bytes)`);
}

run();
```

#### PHP

```php
<?php
$id = "67c1f94b2d8a1c0012a4b301";
$payload = [
    "sampleData" => [
        "batchName" => "Driver Onboarding Sample",
        "rowIndex" => 0,
        "inputData" => [
            "documentType" => "CC",
            "documentNumber" => "1020304050",
        ],
        "results" => [
            "identity" => [
                "fullName" => "Mateo Rojas",
                "status" => "active",
            ],
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id . "/download-sample");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$binary = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($status !== 200) {
    fwrite(STDERR, "Request failed ($status): $binary\n");
    exit(1);
}

file_put_contents("sample.pdf", $binary);
echo "Saved sample.pdf (" . strlen($binary) . " bytes)\n";
```

#### Python

```python
import os
import requests

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}/download-sample"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "sampleData": {
        "batchName": "Driver Onboarding Sample",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {
                "fullName": "Mateo Rojas",
                "status": "active",
            }
        },
    }
}

r = requests.post(url, json=payload, headers=headers)
r.raise_for_status()

with open("sample.pdf", "wb") as f:
    f.write(r.content)

print(f"Saved sample.pdf ({len(r.content)} bytes)")
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "67c1f94b2d8a1c0012a4b301"
	body, _ := json.Marshal(map[string]interface{}{
		"sampleData": map[string]interface{}{
			"batchName": "Driver Onboarding Sample",
			"rowIndex":  0,
			"inputData": map[string]interface{}{
				"documentType":   "CC",
				"documentNumber": "1020304050",
			},
			"results": map[string]interface{}{
				"identity": map[string]interface{}{
					"fullName": "Mateo Rojas",
					"status":   "active",
				},
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/"+id+"/download-sample", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		errBytes, _ := io.ReadAll(resp.Body)
		panic(fmt.Sprintf("status %d: %s", resp.StatusCode, string(errBytes)))
	}

	outFile, err := os.Create("sample.pdf")
	if err != nil {
		panic(err)
	}
	defer outFile.Close()

	n, err := io.Copy(outFile, resp.Body)
	if err != nil {
		panic(err)
	}
	fmt.Printf("Saved sample.pdf (%d bytes)\n", n)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301/download-sample" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -f -o sample.pdf \
  -d '{
    "sampleData": {
      "batchName": "Driver Onboarding Sample",
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      },
      "results": {
        "identity": {
          "fullName": "Mateo Rojas",
          "status": "active"
        }
      }
    }
  }'
```

### Resposta

#### 200 (PDF binário)

```text
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="SmartReport_TemplateSample_67c1f94b2d8a1c0012a4b301.pdf"

<binary PDF byte stream>
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

### Notas

- Não chame `res.json()` em uma resposta `200` deste endpoint; leia a resposta como um buffer binário (`arraybuffer` / `bytes` / `io.Copy`) e grave-a em disco ou armazenamento de objetos.
- Se você omitir `sampleData` e `printHtml` (por exemplo, enviando `{}`), o endpoint usará o `sampleData` salvo no próprio template.
- Para verificações rápidas e iterativas de layout sem geração completa de PDF, use [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Enviar amostra do template](/verifik-pt/smart-reports/send-template-sample)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Obter um template de relatório](/verifik-pt/smart-reports/retrieve-a-report-template)
