# シミュレートレスポンス一覧を取得する

> Smart Report テンプレート設計用にサンドボックスのシミュレートレスポンスが用意されているカタログエンドポイントを一覧取得します

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-simulated-responses/
テンプレート設計インベントリに事前構築済みのサンドボックス・シミュレートレスポンスが用意されている Verifik カタログエンドポイントを一覧取得します。`country` または検索クエリ（`q`）でフィルタリングして、エンドポイントの `code` 識別子と想定される `inputs` を検出できます。

ヘッドレスレポートビルダーや AI エージェントのパイプラインでは、課金対象の本番照会を実行したり本番 PII を取り扱ったりすることなくリアルなモックデータセットを選択するために、このカタログ検出エンドポイントを使用します。返却された任意の `code` を [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response) に渡すことで、[サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)、[テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)、または [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) 用のサンプルペイロードを取得できます。

### エンドポイント

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

Smart-Agent プロキシ（`https://ai.verifik.co`）も同じ `/v2/...` パスを公開しており、お客様自身の `Authorization: Bearer ` ヘッダーが必要です。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `country` | string | いいえ | シミュレートされたエンドポイントを国でフィルタします。 |
| `q` | string | いいえ | 名前、コード、またはメタデータでエンドポイントをフィルタする検索文字列。 |

### リクエスト

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    country: "Colombia",
    q: "cedula",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses?${params.toString()}`,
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
$query = http_build_query([
    "country" => "Colombia",
    "q" => "cedula",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses?" . $query);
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

url = "https://api.verifik.co/v2/smart-report-templates/simulated-responses"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "Colombia",
    "q": "cedula",
}

r = requests.get(url, headers=headers, params=params)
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula"
	req, _ := http.NewRequest("GET", url, nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### レスポンス

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": ["documentType", "documentNumber"],
        "hasExample": true
      }
    ]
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

### 注記

- シミュレートレスポンスの照会ではライブのカタログ検索は実行されず、クレジットも消費されません。
- 各項目の `code` を [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response) で使用して、完全な `dataSample` および `emptySample` ペイロードを取得してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response)
- [サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
