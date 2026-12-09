# テンプレートサンプルを送信する

> サンプルの Smart Report PDF をレンダリングし、関係者によるレビュー用に 1 名以上の受信者へメール送信します

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/send-template-sample/
保存済みの Smart Report テンプレート（`{id}`）を `sampleData` でレンダリングし、生成された PDF を 1 名以上の `recipients` へ直接メール送信します。任意で `printHtml` を指定して HTML 生成をバイパスしたり、`pdfBase64` を指定して事前レンダリング済みの PDF バッファを添付したりすることもできます。

ヘッドレス CI/CD パイプライン、テンプレート承認ワークフロー、および AI エージェントの自動化では、独自のメール基盤を構築することなくコンプライアンス担当者やプロダクト関係者へフォーマット済みレポートのプレビューを配布するためにこのエンドポイントを使用します。埋め込みフォント、ロゴ、事前レンダリング済み HTML、または base64 PDF に対応するため、最大 `64MB` の JSON リクエストボディを受け付けます。

### エンドポイント

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

Smart-Agent プロキシ（`https://ai.verifik.co`）も同じ `/v2/...` パスを公開しており、お客様自身の `Authorization: Bearer ` ヘッダーが必要です。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Content-Type | `application/json` |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | string | **はい** | Smart Report テンプレートの ObjectId。 |

### ボディ

最大 `64MB` の JSON ペイロードをサポートします。

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `recipients` | string[] | **はい** | 有効な受信者メールアドレスの配列（最小 `1` 件）。 |
| `sampleData` | object | **はい** | `inputData`、`results`、`batchName`、および `rowIndex` を含むサンプルペイロード。 |
| `subject` | string | いいえ | カスタムメール件名。デフォルトはテンプレートの `name` を使用した `` `Sample Report: <name>` `` です。 |
| `language` | string | いいえ | メール文面の言語: `"en"` または `"es"`。デフォルトは `"es"` です。 |
| `printHtml` | string | いいえ | テンプレートの `sections` からレンダリングする代わりに PDF へ変換する、任意の事前レンダリング済み HTML ドキュメント。 |
| `pdfBase64` | string | いいえ | サーバー側での PDF 生成を行わずに直接送信する、任意の base64 エンコード済み PDF 添付ファイル。 |

### リクエスト

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/${id}/send-sample`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        recipients: ["compliance@acme.example"],
        subject: "Sample Report: Colombia Driver Onboarding",
        language: "en",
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
$id = "67c1f94b2d8a1c0012a4b301";
$payload = [
    "recipients" => ["compliance@acme.example"],
    "subject" => "Sample Report: Colombia Driver Onboarding",
    "language" => "en",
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

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id . "/send-sample");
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

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}/send-sample"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "recipients": ["compliance@acme.example"],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "language": "en",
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
    },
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
	id := "67c1f94b2d8a1c0012a4b301"
	body, _ := json.Marshal(map[string]interface{}{
		"recipients": []string{"compliance@acme.example"},
		"subject":    "Sample Report: Colombia Driver Onboarding",
		"language":   "en",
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

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/"+id+"/send-sample", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301/send-sample" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "recipients": ["compliance@acme.example"],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "language": "en",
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

### レスポンス

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": ["compliance@acme.example"],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": ["compliance@acme.example"],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

### 注記

- ペイロードを `{ "data": ... }` でラップする他のテンプレートエンドポイントとは異なり、`send-sample` はトップレベルの `success`、`message`、`recipients`、`messageId`、および `delivery` フィールドを返します。
- `language` を省略した場合、メールのデフォルトは `"es"` になります。英語の関係者向け通知には `"en"` を渡してください。
- レンダリングした PDF をメール送信せずにローカルへ保存する場合は、[テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample) を使用してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [レポートテンプレートを取得する](/verifik-ja/smart-reports/retrieve-a-report-template)
