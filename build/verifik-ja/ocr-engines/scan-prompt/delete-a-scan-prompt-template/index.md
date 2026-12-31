# Scan Prompt テンプレートの削除

> Scan Prompt テンプレートを削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/delete-a-scan-prompt-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

クライアントが所有する Scan Prompt テンプレートを完全に削除します。システムテンプレートはクライアントトークンでは削除できません。

- 完全削除
- システムテンプレートを保護

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除するテンプレートの一意の ObjectId。 Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

削除されたテンプレートの確認情報。

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

システムテンプレートを削除しようとしました。

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

テンプレートが見つかりません。

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## 機能

- **テンプレートの削除**: テンプレートを完全に削除
- **アクセス制御**: クライアントは自分のテンプレートのみ削除できます
- **システムテンプレートの保護**: クライアントはシステムテンプレートを削除できません
- **安全な削除**: 削除前にテンプレートの所有権を確認

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- ヘッダー: `Accept: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。
