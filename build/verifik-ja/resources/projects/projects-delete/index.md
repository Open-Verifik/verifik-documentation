# プロジェクトの削除

> プロジェクトと関連するプロジェクトフローを削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/projects/projects-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

プロジェクトと、関連するすべてのプロジェクトフローを完全に削除します。この操作は取り消せません。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除するプロジェクトの一意の識別子 |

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
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Deleted Project",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### 注意事項

- **取り消せない操作**: プロジェクトの削除は永続的で、元に戻せません。関連するすべてのデータがシステムから完全に削除されます。
- **連鎖削除**: プロジェクトを削除すると、関連するプロジェクトフロー、Webhook、プロジェクトメンバー、設定データも削除されます。
- **削除前の確認**: 削除する前に、KYC プロセスの途中にいるユーザーがいないことを確認し、必要なデータをエクスポートし、外部システムの依存関係を調べ、削除がデータ保持要件に適合していることを確認してください。
- **プロジェクトのステータス**: 削除できるのは、ステータスが `draft` または `paused` のプロジェクトのみです。有効なプロジェクトは、先に一時停止する必要があります。
- **安全な削除**: 削除の準備中に新しいユーザーがプロセスを開始しないよう、まずプロジェクトのステータスを "paused" に設定することをご検討ください。
- **データ保持**: この操作ではすべてのプロジェクトデータが完全に削除されるため、削除前に必要なデータをエクスポートしておいてください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- パスパラメータ: `id`
