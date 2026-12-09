# Baixar PDF do Smart Report

> Baixe o fluxo binário do PDF renderizado para uma linha de SmartReport.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/download-smart-report-pdf/
Baixe o arquivo PDF renderizado de um `SmartReport` como um fluxo binário (`Content-Type: application/pdf`). Use este endpoint sempre que o seu backend, portal ou integração precisar dos bytes brutos do PDF em vez do envelope JSON em base64 retornado por [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf).

O parâmetro de consulta opcional `rowIndex` seleciona qual linha do `SmartBatch` vinculado será renderizada ou baixada. Se `rowIndex` for omitido, o endpoint usa `dataSnapshot.rowIndex` no `SmartReport` e, em seguida, `0`.

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-reports/{id}/download` usando o seu próprio cabeçalho `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                        |
| --------------- | ---------------------- | ------------------------------------------------ |
| `Accept`        | `application/pdf`      | Fluxo de resposta PDF binário.                   |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome       | Localização | Tipo   | Obrigatório | Descrição |
| ---------- | ----------- | ------ | ----------- | --------- |
| `id`       | path        | string | **Sim**     | ObjectId do `SmartReport`. |
| `rowIndex` | query       | number | Não         | Índice da linha em base zero para baixar. Usa `dataSnapshot.rowIndex` como fallback e depois `0`. |

### Requisição

Como este endpoint transmite bytes binários brutos de PDF em vez de JSON, configure seu cliente HTTP para ler buffers binários em vez de fazer parse de JSON.

#### Node.js

```javascript
import fs from "fs";
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const response = await axios.get(`https://api.verifik.co/v2/smart-reports/${id}/download`, {
    params: { rowIndex: 0 },
    responseType: "arraybuffer",
    headers: {
      Accept: "application/pdf",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
  });

  fs.writeFileSync("report.pdf", Buffer.from(response.data));
  console.log(`Saved report.pdf (${response.data.byteLength} bytes)`);
};

run();
```

#### PHP

```php
<?php
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/download?rowIndex=0");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/pdf",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$pdfBytes = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode === 200) {
    file_put_contents("report.pdf", $pdfBytes);
    echo "Saved report.pdf (" . strlen($pdfBytes) . " bytes)\n";
} else {
    echo "Download failed ($httpCode): $pdfBytes\n";
}
```

#### Python

```python
import os
import requests

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/download"
headers = {
    "Accept": "application/pdf",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {"rowIndex": 0}

resp = requests.get(url, params=params, headers=headers)
resp.raise_for_status()

with open("report.pdf", "wb") as f:
    f.write(resp.content)

print(f"Saved report.pdf ({len(resp.content)} bytes)")
```

#### Go

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-reports/"+id+"/download?rowIndex=0", nil)
	req.Header.Set("Accept", "application/pdf")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	pdfBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}

	if resp.StatusCode != http.StatusOK {
		fmt.Printf("Download failed (%d): %s\n", resp.StatusCode, string(pdfBytes))
		return
	}

	if err := os.WriteFile("report.pdf", pdfBytes, 0644); err != nil {
		panic(err)
	}
	fmt.Printf("Saved report.pdf (%d bytes)\n", len(pdfBytes))
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download?rowIndex=0" \
  -H "Accept: application/pdf" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -o report.pdf
```

### Resposta

#### 200 OK (PDF binário)

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="Consulta_1.pdf"
Content-Length: 148320

%PDF-1.4
... (binary PDF stream) ...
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
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### Cabeçalhos da resposta (`200 OK`)

| Cabeçalho             | Valor / Formato                                    | Descrição |
| --------------------- | -------------------------------------------------- | --------- |
| `Content-Type`        | `application/pdf`                                  | Tipo MIME do PDF binário. |
| `Content-Disposition` | `attachment; filename="Consulta_<rowIndex+1>.pdf"` | Nome do arquivo em anexo usando numeração de linha em base um (ex.: `Consulta_1.pdf` para `rowIndex: 0`). |
| `Content-Length`      | Tamanho inteiro em bytes                           | Tamanho exato em bytes do PDF transmitido. |

#### Códigos de erro

| Status | Código / Tipo de erro | Causa |
| ------ | --------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente ou inválido. |
| `403` | `Forbidden` | Tentativa de execução compartilhada via x402; use o seu próprio JWT por cliente. |
| `404` | `not_found` | O ID do relatório não existe ou pertence a outro cliente. |
| `404` | `template_not_found` | O template vinculado não foi encontrado. |
| `409` | `MissingParameter` | A validação Joi falhou nos parâmetros de consulta ou de caminho. |
| `409` | `row_not_found` | O `rowIndex` resolvido não existe no lote. |
| `422` | `UnprocessableEntity` | Erro de validação do Mongoose. |

### Webhooks e integração MCP

- **Webhooks**: O caminho `downloadUrl` (`/v2/smart-reports/{id}/download`) é retornado por [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report), [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report) e [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf), bem como nas notificações de ciclo de vida de relatório documentadas em [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- **Equivalente MCP**: Agentes de IA podem obter downloads de PDF do relatório usando a ferramenta MCP `smart_report_download_pdf`. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf)
- [Obter HTML do Smart Report](/verifik-pt/smart-reports/retrieve-smart-report-html)
