# レポートテンプレートを作成する

> ブランディング、レイアウトセクション、テーマ設定、PDF 設定を備えたカスタム Smart Report テンプレートを作成します

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-a-report-template/
認証済みクライアントが所有するカスタム Smart Report テンプレートを作成します。必須項目は `name` のみです。すべてのブランディング、レイアウト `sections`、`reportTheme`、`sampleData`、および PDF エンジンオプションは任意であり、後から [レポートテンプレートを更新する](/verifik-ja/smart-reports/update-a-report-template) で更新できます。

ヘッドレスおよび AI 駆動のパイプラインでは、[テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout) で生成したレイアウトを永続化したり、[テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters) の組み込みスターターを複製してブランド設定を行ったり、コードから `SmartBatch` パイプライン向けの環境別 PDF テンプレートをプロビジョニングしたりするためにこのエンドポイントを使用します。テンプレートを保存すると非同期のサムネイル生成がトリガーされ、作成されたドキュメントを `{ "data": ... }` 内に含めて **HTTP `200`**（`201` ではありません）が返されます。

### エンドポイント

```
POST https://api.verifik.co/v2/smart-report-templates
```

Smart-Agent プロキシ（`https://ai.verifik.co`）も同じ `/v2/...` パスを公開しており、お客様自身の `Authorization: Bearer ` ヘッダーが必要です。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Content-Type | `application/json` |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### ボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `name` | string | **はい** | テンプレートの表示名。最大 `150` 文字。 |
| `description` | string | いいえ | テンプレートの人間可読な説明。最大 `500` 文字。 |
| `batchConfiguration` | string | いいえ | 関連付ける `SmartBatch` 設定の ObjectId。 |
| `country` | string | いいえ | 国の識別子またはラベル。最大 `60` 文字。 |
| `category` | string | いいえ | 検証ドメイン: `"citizen"`、`"company"`、または `"vehicle"`。 |
| `isActive` | boolean | いいえ | テンプレートを有効にするかどうか。デフォルトは `true` です。 |
| `logo` | string | いいえ | ブランドロゴの URL または base64 データ URI。 |
| `primaryColor` | string | いいえ | メインブランドアクセントの 16 進カラーコード。デフォルトは `"#4F46E5"` です。 |
| `identityColor` | string | いいえ | セカンダリ/アイデンティティアクセントの 16 進カラーコード。デフォルトは `"#000000"` です。 |
| `pageBackgroundColor` | string | いいえ | ページ背景の 16 進カラーコード。デフォルトは `"#ffffff"` です。 |
| `header` | object | いいえ | カスタムヘッダーのレイアウトおよびコンテンツ設定。 |
| `footer` | object | いいえ | カスタムフッターのレイアウトおよびコンテンツ設定。 |
| `legend` | string | いいえ | フッターの凡例またはコンプライアンス注記テキスト。最大 `2000` 文字。 |
| `legendPosition` | string | いいえ | 凡例の配置: `"left"`、`"center"`、または `"right"`。 |
| `termsAndConditions` | string | いいえ | 法的利用規約テキスト。最大 `4000` 文字。 |
| `termsPosition` | string | いいえ | 利用規約の配置: `"left"`、`"center"`、または `"right"`。 |
| `sections` | object[] | いいえ | コンテンツブロックとデータバインディングを定義する `ReportSection` オブジェクトの順序付き配列（[`ReportSection` のプロパティ](#reportsection-のプロパティ) を参照）。 |
| `pageSize` | string | いいえ | PDF 用紙サイズ: `"A4"`、`"Letter"`、または `"Legal"`。デフォルトは `"A4"` です。 |
| `layoutVersion` | integer | いいえ | レイアウトレンダラーバージョン: `1` または `2`。 |
| `orientation` | string | いいえ | ページの向き: `"portrait"` または `"landscape"`。デフォルトは `"portrait"` です。 |
| `margins` | object | いいえ | 余白オブジェクト `` `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }` ``。デフォルトは四辺すべて `40` です。 |
| `pdfEngine` | string | いいえ | PDF レンダリングエンジン: `"puppeteer"` または `"pdfkit"`。デフォルトは `"puppeteer"` です。 |
| `showPageNumbers` | boolean | いいえ | レンダリングされた PDF にページ番号を表示します。 |
| `pageNumberPosition` | string | いいえ | ページ番号の位置: `"top-left"`、`"top-center"`、`"top-right"`、`"bottom-left"`、`"bottom-center"`、または `"bottom-right"`。 |
| `pageNumberDivider` | boolean / string | いいえ | ページ番号の区切り線設定。 |
| `watermark` | object | いいえ | 透かしオーバーレイの設定。 |
| `security` | object | いいえ | PDF 暗号化設定 `` `{ "enabled": true, "password": "..." }` ``。 |
| `signature` | object | いいえ | 署名ブロックの設定。 |
| `logoSettings` | object | いいえ | ロゴのサイズおよび配置設定。 |
| `sheetImages` | object[] | いいえ | 埋め込みテンプレート画像アセット。最大 `12` 件。 |
| `customFonts` | object[] | いいえ | カスタムフォント定義（Google Fonts、外部 URL、またはアップロード済みファイル）。最大 `6` 件。 |
| `headerLogos` | object[] | いいえ | ヘッダーに表示する追加ロゴ。最大 `16` 件。 |
| `bodyTopPadding` | number | いいえ | ドキュメント本文の上部パディング（`0`〜`600`）。 |
| `sampleData` | object | いいえ | プレビューやサンプルダウンロードのフォールバックデータセットとして使用されるサンプル検証ペイロード（`inputData`、`results`、`batchName`、`rowIndex`）。 |
| `endpointDesign` | object | いいえ | エンドポイント固有のプレゼンテーションメタデータ。 |
| `reportTheme` | string / object | いいえ | テーマプリセット ID（`"premium_dark"`、`"light_cards"`、`"editorial"`、`"dashboard"`）または完全なテーマ設定オブジェクト（[テーマ設定](#テーマ設定) を参照）。 |

#### `ReportSection` のプロパティ

`sections` の各要素はレポート内の 1 つのブロックを表します。共通プロパティには `id`、`type`、`order`、`dataPath`、`label`、`staticContent`、`columns`、`columnsPerRow`、`keyOverrides`、`valueRules`、`chartKind`、`style`、`condition`、および `frame` があります。

サポートされる `type` の値：

- **基本レイアウト**: `header`、`text`、`table`、`field`、`image`、`divider`、`spacer`、`shape`
- **構造化ブロック**: `dataTable`、`card`、`badge`、`keyValueGrid`、`repeater`、`reportBlocks`、`themeBlock`
- **テーマ付き検証ブロック**: `coverPage`、`scoreGauge`、`categoryBreakdown`、`checkTable`、`findings`、`sources`、`sourceCards`

#### テーマ設定

`reportTheme` はプリセット文字列（`"premium_dark"`、`"light_cards"`、`"editorial"`、`"dashboard"`）または以下のプロパティを含むオブジェクトを受け付けます：

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

[テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) でテストしたペイロードを移行する場合は、保存する前にトップレベルのプレビュー用ヘルパー（`scoreScale`、`themeTokens`、`scoreSettings`）を `reportTheme` 内（`reportTheme.scoreScale`、`reportTheme.tokens`、`reportTheme.scoreEnabled`、`reportTheme.scoreProfile`）へ移動してください。

### リクエスト

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v2/smart-report-templates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
    body: JSON.stringify({
      name: "Colombia Driver Onboarding Report",
      description: "Themed driver verification report for fleet onboarding",
      country: "CO",
      category: "citizen",
      isActive: true,
      pageSize: "A4",
      layoutVersion: 2,
      orientation: "portrait",
      margins: { top: 40, right: 40, bottom: 40, left: 40 },
      pdfEngine: "puppeteer",
      primaryColor: "#4F46E5",
      identityColor: "#111827",
      pageBackgroundColor: "#ffffff",
      showPageNumbers: true,
      pageNumberPosition: "bottom-right",
      reportTheme: {
        id: "light_cards",
        scoreEnabled: true,
        scoreProfile: "cabify_driver",
        scoreScale: "percent",
        locale: "en",
        showVerifiedBadge: true,
      },
      sections: [
        {
          id: "sec-header",
          type: "header",
          order: 0,
          label: "Driver Verification Report",
        },
        {
          id: "sec-score",
          type: "scoreGauge",
          order: 1,
          label: "Verification Score",
        },
        {
          id: "sec-subject",
          type: "keyValueGrid",
          order: 2,
          label: "Subject Details",
          dataPath: "inputData",
          columnsPerRow: 2,
        },
      ],
    }),
  });

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$payload = [
    "name" => "Colombia Driver Onboarding Report",
    "description" => "Themed driver verification report for fleet onboarding",
    "country" => "CO",
    "category" => "citizen",
    "isActive" => true,
    "pageSize" => "A4",
    "layoutVersion" => 2,
    "orientation" => "portrait",
    "margins" => ["top" => 40, "right" => 40, "bottom" => 40, "left" => 40],
    "pdfEngine" => "puppeteer",
    "primaryColor" => "#4F46E5",
    "identityColor" => "#111827",
    "pageBackgroundColor" => "#ffffff",
    "showPageNumbers" => true,
    "pageNumberPosition" => "bottom-right",
    "reportTheme" => [
        "id" => "light_cards",
        "scoreEnabled" => true,
        "scoreProfile" => "cabify_driver",
        "scoreScale" => "percent",
        "locale" => "en",
        "showVerifiedBadge" => true,
    ],
    "sections" => [
        [
            "id" => "sec-header",
            "type" => "header",
            "order" => 0,
            "label" => "Driver Verification Report",
        ],
        [
            "id" => "sec-score",
            "type" => "scoreGauge",
            "order" => 1,
            "label" => "Verification Score",
        ],
        [
            "id" => "sec-subject",
            "type" => "keyValueGrid",
            "order" => 2,
            "label" => "Subject Details",
            "dataPath" => "inputData",
            "columnsPerRow" => 2,
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates");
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

url = "https://api.verifik.co/v2/smart-report-templates"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": True,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {"top": 40, "right": 40, "bottom": 40, "left": 40},
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": True,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": True,
        "scoreProfile": "cabify_driver",
        "scoreScale": "percent",
        "locale": "en",
        "showVerifiedBadge": True,
    },
    "sections": [
        {
            "id": "sec-header",
            "type": "header",
            "order": 0,
            "label": "Driver Verification Report",
        },
        {
            "id": "sec-score",
            "type": "scoreGauge",
            "order": 1,
            "label": "Verification Score",
        },
        {
            "id": "sec-subject",
            "type": "keyValueGrid",
            "order": 2,
            "label": "Subject Details",
            "dataPath": "inputData",
            "columnsPerRow": 2,
        },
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
		"name":                "Colombia Driver Onboarding Report",
		"description":         "Themed driver verification report for fleet onboarding",
		"country":             "CO",
		"category":            "citizen",
		"isActive":            true,
		"pageSize":            "A4",
		"layoutVersion":       2,
		"orientation":         "portrait",
		"margins":             map[string]int{"top": 40, "right": 40, "bottom": 40, "left": 40},
		"pdfEngine":           "puppeteer",
		"primaryColor":        "#4F46E5",
		"identityColor":       "#111827",
		"pageBackgroundColor": "#ffffff",
		"showPageNumbers":     true,
		"pageNumberPosition":  "bottom-right",
		"reportTheme": map[string]interface{}{
			"id":                "light_cards",
			"scoreEnabled":      true,
			"scoreProfile":      "cabify_driver",
			"scoreScale":        "percent",
			"locale":            "en",
			"showVerifiedBadge": true,
		},
		"sections": []map[string]interface{}{
			{"id": "sec-header", "type": "header", "order": 0, "label": "Driver Verification Report"},
			{"id": "sec-score", "type": "scoreGauge", "order": 1, "label": "Verification Score"},
			{"id": "sec-subject", "type": "keyValueGrid", "order": 2, "label": "Subject Details", "dataPath": "inputData", "columnsPerRow": 2},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": { "top": 40, "right": 40, "bottom": 40, "left": 40 },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      { "id": "sec-header", "type": "header", "order": 0, "label": "Driver Verification Report" },
      { "id": "sec-score", "type": "scoreGauge", "order": 1, "label": "Verification Score" },
      { "id": "sec-subject", "type": "keyValueGrid", "order": 2, "label": "Subject Details", "dataPath": "inputData", "columnsPerRow": 2 }
    ]
  }'
```

### レスポンス

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

### 注記

- 作成に成功すると HTTP **`200`**（`201` ではありません）が返され、バックグラウンドで非同期のサムネイル生成がトリガーされます。
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) で使用されるトップレベルのプレビュー用ヘルパー（`scoreScale`、`themeTokens`、`scoreSettings`）は、トップレベルのテンプレートフィールドとしては保存されません。テンプレートを永続化する際は、これらを `reportTheme` 内（`scoreScale`、`tokens`、`scoreEnabled`/`scoreProfile`）に配置してください。
- 返された `_id` を保存しておくと、サンプル PDF のレンダリング、関係者へのプレビュー送信、自動化された `SmartBatch` ジョブへのテンプレート紐付けに使用できます。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [レポートテンプレート一覧を取得する](/verifik-ja/smart-reports/list-report-templates)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)
- [テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters)
