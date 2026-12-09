# チェックリストを取得

> クライアントアカウント上の Check List を id で 1 件取得する
> Canonical docs: https://docs.verifik.co/verifik-ja/check-list/retrieve-a-check-list/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists/{id}`

保存済みリストを返します: name、countries、domains、featureCodes、status。これらのコードを、対応する SmartCheck / カタログ URL と一緒に使います。このパスにチェックリスト実行アクションはありません。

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
      "people",
      "vehicles"
    ],
    "featureCodes": [
      "co-cedula",
      "cl-rut"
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

id で Check List を 1 件読み込みます。リストは JWT 上のクライアントに属している必要があります。無効な ObjectId、存在しないリスト、他のクライアントのリストは `404` を返します。

この呼び出しは照会を実行せず、クレジットも消費しません。ドキュメントの `featureCodes` を使って、各カタログ API を自分で呼び出してください。

### Notes

- 無効な ObjectId と他のクライアントのリストは、どちらも `404`（`check_list_not_found`）です。
- 応答にはホスト型の再開 URL やバッチ URL は含まれません。Check List は組み合わせだけを保存します。
- フィールドを変えるには [チェックリストを更新](/verifik-ja/check-list/update-a-check-list) を使います。削除するには [チェックリストを削除](/verifik-ja/check-list/delete-a-check-list) を使います。
- `featureCodes` のコードを実行するのは通常のカタログ呼び出しで、そこでクレジットが消費されます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
