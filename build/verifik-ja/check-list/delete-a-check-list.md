# チェックリストを削除

> 自分が所有する Check List を削除し、削除したドキュメントを受け取る
> Canonical docs: https://docs.verifik.co/verifik-ja/check-list/delete-a-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

クライアントのコレクションからリストを削除し、削除されたドキュメントを返します。この呼び出しのあと、同じ id への GET / PUT / DELETE は 404 を返します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 作成または一覧から得た Check List の ObjectId。 |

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
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia",
      "Chile"
    ],
    "domains": [
      "people"
    ],
    "featureCodes": [
      "co-cedula"
    ],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:33:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "check_list_not_found",
  "code": "check_list_not_found"
}
```

自分が所有する Check List を削除します。API は削除したドキュメントを `{ data }` で返します。無効な ObjectId、存在しないリスト、他のクライアントのリストは `404` を返します。

削除は照会を実行せず、クレジットも消費しません。同じフィーチャーコードを使ったカタログ履歴と SmartBatch ジョブは削除されません。

### Notes

- `200` の本文は削除されたドキュメントであり、空のオブジェクトではありません。
- 無効な ObjectId と他のクライアントのリストは、どちらも `404`（`check_list_not_found`）です。
- 削除はクレジットを消費せず、カタログや SmartBatch の作業もキャンセルしません。
- チェックリスト実行エンドポイントはありません。[Check List](/verifik-ja/check-list) と [SmartBatch](/verifik-ja/smart-batch) を見てください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
