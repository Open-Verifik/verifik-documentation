# レポートテンプレートを削除する

> クライアントアカウントが所有するカスタム Smart Report テンプレートを削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/delete-a-report-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-report-templates/{id}`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report テンプレートの ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

認証済みクライアントが所有するカスタム Smart Report テンプレートを削除します。削除されたテンプレートドキュメントは `{ "data": ... }` 内に返されます。

ヘッドレスワークフローや自動テストパイプラインでは、一時テンプレートのクリーンアップや廃止されたレポートデザインの削除にこのエンドポイントを使用します。組み込みの `"System"` テンプレートは削除できず、`403`（`system_template_readonly`）を返します。テンプレートを削除してもクレジットは消費されず、過去に生成された `SmartBatch` レポートも削除されません。

### 注記

- 組み込みの `"System"` テンプレートは削除できません（`403` `system_template_readonly`）。
- 削除後は、同じ `{id}` を対象とする後続の `GET`、`PUT`、または `DELETE` リクエストは `{ "data": null }`（`GET` の場合）または `404` `not_found`（`PUT`/`DELETE` の場合）を返します。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [レポートテンプレート一覧を取得する](/verifik-ja/smart-reports/list-report-templates)
- [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template)
- [レポートテンプレートを取得する](/verifik-ja/smart-reports/retrieve-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
