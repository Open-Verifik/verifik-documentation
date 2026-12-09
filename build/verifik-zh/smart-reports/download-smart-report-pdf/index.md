# 下载 Smart Report PDF

> 以二进制流形式下载指定 SmartReport 行的已渲染 PDF 文件。

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/download-smart-report-pdf/
以二进制流形式下载 `SmartReport` 的已渲染 PDF 文件（`Content-Type: application/pdf`）。当你的后端、门户或集成需要原始 PDF 字节而非 [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 返回的 base64 JSON 信封时，请使用此端点。

可选的 `rowIndex` 查询参数用于选择要渲染或下载关联 `SmartBatch` 中的哪一行。如果省略 `rowIndex`，端点会依次回退到 `SmartReport` 上的 `dataSnapshot.rowIndex` 以及默认值 `0`。

### 端点

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

使用你自己的每客户 `Authorization: Bearer `，也可通过 Smart-Agent 代理地址 `https://ai.verifik.co/v2/smart-reports/{id}/download` 访问此端点。共享 x402 执行会被拦截并返回 `403 Forbidden`。

### 请求头

| 名称 | 值 | 说明 |
| --- | --- | --- |
| `Accept` | `application/pdf` | 二进制 PDF 响应流。 |
| `Authorization` | `Bearer ` | 客户作用域 JWT（`authUser.clientId`）。 |

### 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | path | string | **是** | `SmartReport` ObjectId。 |
| `rowIndex` | query | number | 否 | 要下载的从零开始的行索引。省略时依次回退至 `dataSnapshot.rowIndex` 和 `0`。 |

### 请求示例

由于此端点返回的是原始二进制 PDF 字节而非 JSON，请将你的 HTTP 客户端配置为读取二进制缓冲区而不是解析 JSON。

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

### 响应示例

#### 200 OK（二进制 PDF）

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

#### 响应头（`200 OK`）

| 响应头 | 值 / 格式 | 说明 |
| --- | --- | --- |
| `Content-Type` | `application/pdf` | 二进制 PDF MIME 类型。 |
| `Content-Disposition` | `attachment; filename="Consulta_<rowIndex+1>.pdf"` | 使用从 1 开始的行号作为附件文件名（例如 `rowIndex: 0` 对应 `Consulta_1.pdf`）。 |
| `Content-Length` | 整数字节长度 | 流式返回的 PDF 精确字节大小。 |

#### 错误码说明

| 状态码 | 错误码 / 类型 | 原因 |
| --- | --- | --- |
| `401` | `Unauthorized` | JWT 缺失或无效。 |
| `403` | `Forbidden` | 尝试使用共享 x402 执行；请改用你自己的每客户 JWT。 |
| `404` | `not_found` | 报告 ID 不存在或属于其他客户。 |
| `404` | `template_not_found` | 无法找到关联的模板。 |
| `409` | `MissingParameter` | 查询参数或路径参数未通过 Joi 校验。 |
| `409` | `row_not_found` | 解析得到的 `rowIndex` 在批次中不存在。 |
| `422` | `UnprocessableEntity` | Mongoose 校验错误。 |

### Webhooks 与 MCP 集成

- **Webhooks**：`downloadUrl` 路径（`/v2/smart-reports/{id}/download`）会随 [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)、[获取 Smart Report](/verifik-zh/smart-reports/retrieve-a-smart-report)、[生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 的响应返回，也会包含在 [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks) 文档所述的报告生命周期通知中。
- **MCP 等效工具**：AI 智能体可通过 `smart_report_download_pdf` MCP 工具获取报告 PDF 下载信息。详见 [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf)
- [获取 Smart Report HTML](/verifik-zh/smart-reports/retrieve-smart-report-html)
