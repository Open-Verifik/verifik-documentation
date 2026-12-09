# シミュレートレスポンスを取得する

> 特定のカタログエンドポイントコードに対するサンドボックスのシミュレートペイロード、フィールドアウトライン、および空/欠損バリアントを取得します

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/retrieve-simulated-response/
[シミュレートレスポンス一覧を取得する](/verifik-ja/smart-reports/list-simulated-responses) で検出したカタログエンドポイント `code` に対して、シミュレートされたサンドボックスレスポンス、フィールドの `outline`、`dataSample`、および `emptySample` を取得します。返却される `sample` の状態は、レコードあり（`"data"`）、一致なし（`"empty"`）、データ欠損（`"missing"`）の間で切り替えられ、`listSize` によって配列の行数を制御できます。

ヘッドレスでのテンプレート設計や自動 QA ワークフローでは、本番の `SmartBatch` パイプライン向けにテンプレートを保存・出荷する前に、空のテーブル、任意フィールドの欠損、複数ページの配列（`listSize` は `2`〜`30`）といったエッジケースがテンプレート上でどのようにレンダリングされるかをこのエンドポイントで検証できます。

### エンドポイント

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

Smart-Agent プロキシ（`https://ai.verifik.co`）も同じ `/v2/...` パスを公開しており、お客様自身の `Authorization: Bearer ` ヘッダーが必要です。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### パラメータ

| 名前 | 型 | 場所 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `code` | string | パス | **はい** | [シミュレートレスポンス一覧を取得する](/verifik-ja/smart-reports/list-simulated-responses) から取得したカタログエンドポイントコード。 |
| `availability` | string | クエリ | いいえ | `sample` に配置するシミュレート状態: `"data"`、`"empty"`、または `"missing"`。デフォルトは `"data"` です。 |
| `listSize` | integer | クエリ | いいえ | 配列/リストフィールド用に生成する合成アイテム数。有効範囲: `2`〜`30`。 |

### リクエスト

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const code = "co_cedula";
  const params = new URLSearchParams({
    availability: "data",
    listSize: "5",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses/${code}?${params.toString()}`,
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
$code = "co_cedula";
$query = http_build_query([
    "availability" => "data",
    "listSize" => 5,
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses/" . $code . "?" . $query);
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

code = "co_cedula"
url = f"https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "availability": "data",
    "listSize": 5,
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses/co_cedula?availability=data&listSize=5"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses/co_cedula?availability=data&listSize=5" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### レスポンス

#### 200（検出あり）

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": ["documentType", "documentNumber"],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200（未検出）

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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

#### 409

```json
{
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

### 注記

- `{code}` がサンドボックスインベントリに存在しない場合、このエンドポイントは `found: false`、空の `outline` と `sample` オブジェクト、および説明の `note` を含めて HTTP `200` を返します。
- `listSize` は `2` から `30` までの整数を受け付け、[テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample) を介した複数ページ PDF のページ送りテストに便利です。
- このエンドポイントはライブ検証を実行せず、クレジットも消費しません。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [シミュレートレスポンス一覧を取得する](/verifik-ja/smart-reports/list-simulated-responses)
- [サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
