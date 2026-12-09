# チェックリスト一覧

> クライアントアカウントに保存された Check List を新しい順で一覧取得する
> Canonical docs: https://docs.verifik.co/verifik-ja/check-list/list-all-check-lists/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists`

クライアントの保存済みリストを返します。各項目には name、countries、domains、featureCodes、status が含まれます。page がある場合、応答には total、limit、page、pages も含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | — | 指定すると API がページネーションし、total、limit、page、pages を返します。省略すると一致する配列だけが返ります。 Example: `1`. |
| `perPage` | `integer` | No | — | ページサイズ。limit のエイリアス。page を省略しても適用されます。 Example: `20`. |
| `limit` | `integer` | No | — | ページサイズ。perPage のエイリアス。 |
| `search` | `string` | No | — | 大文字小文字を区別しない名前フィルタ。 Example: `Colombia`. |
| `text` | `string` | No | — | search のエイリアス。 |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "search": "Colombia"
}
```

### Sample Responses

#### 200 with page

```json
{
  "data": [
    {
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
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 without page

```json
{
  "data": [
    {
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
  ]
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

認証済みクライアントに保存された Check List を一覧します。結果はそのクライアントに限定され、`updatedAt` の降順（新しい順）で並びます。この呼び出しは照会を実行せず、クレジットも消費しません。

名前で絞り込むには `search`（または `text`）を使います。ページネーションのメタデータが必要なときは `page` を送ってください。`page` を省略すると、一致する配列だけが `data` に入り、`total` / `pages` フィールドはありません。

### Notes

- リストは JWT 上のクライアントに属します。他のクライアントのリストは読めません。
- 並び順は常に新しい `updatedAt` が先です。
- `search` と `text` は同じ大文字小文字を区別しない名前一致です。
- `perPage` と `limit` はエイリアスです。`page` なしで `limit` を送っても、配列は上限されます。
- このエンドポイントはクレジットを消費せず、保存したサービスも実行しません。
- 製品の手順: [Check List](/verifik-ja/check-list)。作成: [チェックリストを作成](/verifik-ja/check-list/create-a-check-list)。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/check-lists
```

- Query params: `page`, `perPage`, `limit`, `search`, `text`
