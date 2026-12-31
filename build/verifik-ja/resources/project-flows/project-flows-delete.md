# プロジェクトフローの削除

> プロジェクトフローと関連する設定を削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/project-flows/project-flows-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

プロジェクトフローと、関連するすべての設定を完全に削除します。この操作は取り消せません。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除するプロジェクトフローの一意の識別子 |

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
    "_id": "64a1b2c3d4e5f6789012346",
    "type": "onboarding",
    "target": "personal",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "Cannot delete project flow with active users",
  "code": "Conflict"
}
```

### 注意事項

- **取り消せない操作**: プロジェクトフローの削除は永続的で、元に戻せません。関連するすべての設定データがシステムから完全に削除されます。
- **論理削除の動作**: 開発環境では、プロジェクトフローは論理削除されます（削除済みとしてマークされますが、データベースには残ります）。本番環境では完全に削除されます。
- **連鎖削除**: プロジェクトフローを削除すると、関連する設定データ、Webhook の参照、連携設定、書類テンプレートも削除されます。
- **親プロジェクトへの影響**: プロジェクトフローを削除すると、親プロジェクトの `projectFlows` 配列から取り除かれ、プロジェクト全体の設定状況に影響する場合があります。
- **削除前の確認**: 削除する前に、検証プロセスの途中にいるユーザーがいないこと、親プロジェクトがこのフローに依存していないか、外部システムがこのフローに依存していないことを確認し、必要な設定データをエクスポートしてください。
- **安全な削除**: 削除の準備中に新しいユーザーがプロセスを開始しないよう、まずプロジェクトフローのステータスを "paused" に設定することをご検討ください。
- **データ保持**: この操作ではフロー固有の設定がすべて完全に削除されるため、削除前に必要な設定データをエクスポートしておいてください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- パスパラメータ: `id`
