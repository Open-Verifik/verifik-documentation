# Smart Report をメールで送信する

> レンダリング済みの SmartReport PDF を 1 名以上の受信者にメール送信し（任意で全行の PDF や事前レンダリング済みファイルを添付）、配信 Webhook を発火させます。

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/send-smart-report-email/
PDF レポートを添付して `SmartReport` をメールで配信します。Verifik に単一行（`rowIndex`）または全行（`sendAll: true`、最大 `50` 行）の PDF をレンダリングさせることも、事前にレンダリングした `printHtml`、`pdfBase64`、または `pdfFiles` ペイロードを渡すこともできます。

メールを送信すると `SmartReport` ドキュメントに `emailDelivery` が記録され、成功時には `smart_batch_report_sent`、配信失敗時には `smart_batch_report_delivery_failed` が発火されます。

### エンドポイント

```
POST https://api.verifik.co/v2/smart-reports/{id}/send-email
```

このエンドポイントは最大 **64 MB** の JSON ペイロードを受け付けます。お客様自身のクライアント別 `Authorization: Bearer ` を使用して Smart-Agent プロキシ経由の `https://ai.verifik.co/v2/smart-reports/{id}/send-email` からも利用できます。共有 x402 による実行は `403 Forbidden` でブロックされます。

### ヘッダー

| 名前 | 値 | 説明 |
| --- | --- | --- |
| `Content-Type` | `application/json` | リクエストペイロードの形式（上限 64 MB）。 |
| `Authorization` | `Bearer ` | クライアント単位の JWT（`authUser.clientId`）。 |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | string | **はい** | `SmartReport` ObjectId。 |

### ボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `recipients` | string[] | **はい** | 有効な受信者メールアドレスの配列（最小 `1` 件）。 |
| `subject` | string | いいえ | カスタムメール件名。 |
| `language` | string | いいえ | メール文面の言語: `"en"` または `"es"`。デフォルトは `"es"`。 |
| `rowIndex` | number | いいえ | `sendAll` が有効でない場合にレンダリングして添付する 0 始まりの行インデックス。 |
| `sendAll` | boolean | いいえ | `true` の場合、最大 `50` 行（`MAX_SEND_ALL_ROWS`）を送信し、バッチに 2 行以上ある場合は 1 行につき 1 つの PDF を添付します。 |
| `engine` | string | いいえ | PDF レンダリングエンジン: `"pdfkit"` または `"puppeteer"`。 |
| `printHtml` | string | いいえ | 変換して添付する事前レンダリング済み HTML 文字列（最大 `64000000` 文字）。 |
| `pdfBase64` | string | いいえ | 直接添付する事前レンダリング済み base64 エンコード PDF 文字列（最大 `64000000` 文字）。 |
| `pdfFiles` | object[] | いいえ | 最大 `200` 件の添付オブジェクト配列（`{ filename, pdfBase64 }`）。各オブジェクトで `filename`（最大 `80` 文字）と `pdfBase64`（最大 `64000000` 文字）が必須です。 |

#### 添付ファイルとバッチ配信のルール

- **`sendAll` の上限**: バッチ内の全行送信は最大 `50` 行（`MAX_SEND_ALL_ROWS`）までサポートされています。50 行を超えると `409 Conflict`（`send_all_limit`）で失敗します。バッチに 2 行以上含まれる場合、各行が個別の PDF ファイルとして添付されます。
- **事前レンダリング済みペイロード**: 統合システム側ですでにカスタム添付ファイルをレンダリングしている場合は、`pdfFiles`（最大 `200` 件）、`pdfBase64`、または `printHtml` を指定します。破損した PDF データは `500`（`invalid_pdf`）を返し、添付ファイルが 0 件に解決されるリクエストは `409 Conflict`（`no_pdf_attachments`）を返します。
- **配信結果レスポンス**: 検証と PDF 準備が成功した後にメールトランスポートが失敗した場合、エンドポイントは `"success": false`、`"messageId": null`、および `"error"` フィールドを含む HTTP `200 OK` を返し、同時に `emailDelivery` を記録して `smart_batch_report_delivery_failed` を発火します。

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-reports/${id}/send-email`,
    {
      recipients: ["compliance@example.com"],
      subject: "Background Verification Report - Applicant 42",
      language: "en",
      rowIndex: 0,
      engine: "puppeteer",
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
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/send-email");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "recipients" => ["compliance@example.com"],
    "subject" => "Background Verification Report - Applicant 42",
    "language" => "en",
    "rowIndex" => 0,
    "engine" => "puppeteer",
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
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/send-email"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "recipients": ["compliance@example.com"],
    "subject": "Background Verification Report - Applicant 42",
    "language": "en",
    "rowIndex": 0,
    "engine": "puppeteer",
}

response = requests.post(url, json=payload, headers=headers)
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
		"recipients": []string{"compliance@example.com"},
		"subject":    "Background Verification Report - Applicant 42",
		"language":   "en",
		"rowIndex":   0,
		"engine":     "puppeteer",
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-reports/"+id+"/send-email", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/send-email" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "recipients": ["compliance@example.com"],
    "subject": "Background Verification Report - Applicant 42",
    "language": "en",
    "rowIndex": 0,
    "engine": "puppeteer"
  }'
```

### レスポンス

#### 200 OK（送信済み）

```json
{
  "success": true,
  "message": "Email sent successfully",
  "recipients": ["compliance@example.com"],
  "messageId": "<message-id@example.com>"
}
```

#### 200 OK（配信失敗）

```json
{
  "success": false,
  "message": "Failed to send email",
  "recipients": ["compliance@example.com"],
  "messageId": null,
  "error": "SMTP transport rejected recipient"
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
  "message": "send_all_limit",
  "code": "send_all_limit"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### 500

```json
{
  "message": "invalid_pdf",
  "code": "invalid_pdf"
}
```

#### エラーコード

| ステータス | エラーコード / 種別 | 原因 |
| --- | --- | --- |
| `401` | `Unauthorized` | JWT が欠落または無効です。 |
| `403` | `Forbidden` | 共有 x402 による実行が試行されました。クライアント別 JWT を使用してください。 |
| `404` | `not_found` | レポート ID が存在しないか、別のクライアントに属しています。 |
| `404` | `template_not_found` | リンクされたテンプレートが見つかりませんでした。 |
| `409` | `MissingParameter` | Joi 検証に失敗しました（例: `recipients` の欠落または無効な値）。 |
| `409` | `send_all_limit` | `50` 行を超えるバッチ（`MAX_SEND_ALL_ROWS`）に対して `sendAll: true` が要求されました。 |
| `409` | `no_pdf_attachments` | リクエストに対して PDF 添付ファイルを解決またはレンダリングできませんでした。 |
| `409` | `row_not_found` | 要求された `rowIndex` がバッチ内に存在しません。 |
| `422` | `UnprocessableEntity` | Mongoose 検証エラーです。 |
| `500` | `invalid_pdf` | 指定された `pdfBase64` または `pdfFiles` ペイロードが有効な PDF ではありません。 |

### Webhook と MCP 統合

- **Webhook**: 配信が成功すると `smart_batch_report_sent`、失敗すると `smart_batch_report_delivery_failed` を自動的に発火し、`SmartReport` に `emailDelivery` を記録します。詳細は [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) を参照してください。
- **MCP 相当ツール**: AI エージェントは `smart_report_send_email` MCP ツール経由でレポートメールを送信できます。詳細は [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents) を参照してください。

### 注記

- メールトランスポートエラーは非 200 ステータスコードではなく、`messageId: null` と `error` を伴う `success: false` として返されるため、常に `200 OK` ボディ内の `success` を確認してください。
- 1 回の呼び出しで検証ステップの実行、PDF 生成、およびメール送信を行いたい場合は、[Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report) を使用してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
