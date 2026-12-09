# 预览模板 HTML

> 在内存中将 Smart Report 模板渲染为 HTML，无需写入数据库或启动 Chromium

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/preview-template-html/
完全在内存中将任意 Smart Report 模板定义渲染为独立的 HTML 文档。预览渲染过程中不会创建或更新数据库记录，也不会启动 Chromium，从而为交互式模板编辑器、CI 校验检查及 AI 设计迭代保持极快的响应速度。

在无头与 AI 流水线中，可在通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 或 [更新报告模板](/verifik-zh/smart-reports/update-a-report-template) 持久化模板之前，使用此端点对 `sections`、`reportTheme`、页边距以及核验评分设置（`score`、`scoreProfile`、`scoreScale`）进行迭代调试。如果在渲染带主题或带评分的模板时未在 `sampleData` 中提供 `steps` 或 `results`，渲染器会自动注入合成的司机示例数据，以确保预览完整呈现。

### 端点

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

Smart-Agent 代理（`https://ai.verifik.co`）暴露了完全相同的 `/v2/...` 路径，并同样要求携带你自己的 `Authorization: Bearer ` 请求头。

### 请求头

| 名称 | 值 |
| --- | --- |
| Content-Type | `application/json` |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### 请求体参数

此端点接受预览/评分辅助字段以及所有公开的模板设计字段（`sections`、`reportTheme`、`sampleData`、`margins`、`pageSize`、`orientation`、`pdfEngine`、`primaryColor`、`identityColor`、`pageBackgroundColor`、`logo`、`header`、`footer`、`legend`、`termsAndConditions`、`watermark`、`showPageNumbers`、`customFonts` 等）。

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `name` | string | 否 | 显示在预览页眉/元数据中的可选报告标题。 |
| `preview` | boolean | 否 | 预览模式开关。默认为 `true`。 |
| `score` | boolean | 否 | 启用核验评分计算并在响应中包含 `verificationScore`。 |
| `scoreProfile` | string | 否 | 来自 [列出评分配置](/verifik-zh/smart-reports/list-score-profiles) 的评分配置 ID。最多 `64` 个字符。 |
| `scoreScale` | string | 否 | 评分显示刻度：`"unit"` 或 `"percent"`。顶层预览辅助字段；持久化时请保存至 `reportTheme.scoreScale`。 |
| `themeTokens` | object | 否 | 自定义主题 Token 覆盖配置。顶层预览辅助字段；持久化时请保存至 `reportTheme.tokens`。 |
| `scoreSettings` | object | 否 | 评分展示设置。顶层预览辅助字段；持久化时请保存至 `reportTheme`（`scoreEnabled`、`scoreProfile`）。 |
| `sections` | object[] | 否 | 要渲染的 `ReportSection` 区块数组。 |
| `reportTheme` | string / object | 否 | 主题预设 ID（`"premium_dark"`、`"light_cards"`、`"editorial"`、`"dashboard"`）或完整的 `reportTheme` 配置对象。 |
| `sampleData` | object | 否 | 核验示例负载（`inputData`、`results`、`batchName`、`rowIndex`）。在带主题或带评分的预览中若省略，将自动注入合成司机示例数据。 |
| `pageSize` | string | 否 | `"A4"`、`"Letter"` 或 `"Legal"`。默认为 `"A4"`。 |
| `orientation` | string | 否 | `"portrait"` 或 `"landscape"`。默认为 `"portrait"`。 |
| `margins` | object | 否 | 页边距对象 `` `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }` ``。 |

### 请求示例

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

### 响应示例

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

#### 409（unknown_score_profile）

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409（MissingParameter）

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

### 注意事项

- 仅当启用核验评分时（`score: true` 或在 `reportTheme` 中启用），`data` 中才会包含 `verificationScore`。
- 由于此端点纯内存渲染、无数据库写入且不启动 Chromium，因此非常适合在调用 [下载模板示例](/verifik-zh/smart-reports/download-template-sample) 进行最终 PDF 分页检查前用于快速排版迭代。
- 当通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 或 [更新报告模板](/verifik-zh/smart-reports/update-a-report-template) 持久化已预览的设计时，请将顶层预览辅助字段（`scoreScale`、`themeTokens`、`scoreSettings`）放入 `reportTheme`（`reportTheme.scoreScale`、`reportTheme.tokens`、`reportTheme.scoreEnabled`/`reportTheme.scoreProfile`）中。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出评分配置](/verifik-zh/smart-reports/list-score-profiles)
- [生成模板布局](/verifik-zh/smart-reports/generate-template-layout)
- [下载模板示例](/verifik-zh/smart-reports/download-template-sample)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)
