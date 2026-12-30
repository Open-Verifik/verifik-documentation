# すべてのコレクションを一覧表示する

> 特定のクライアントが作成したすべてのコレクションを取得します。必要なパラメータはアクセストークンのみです。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-collections/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections`

認証済みクライアントが所有するすべての顔認識コレクションを取得します。クエリパラメータやパスパラメータは不要で、対象範囲は Bearer トークンから決まります。

- 無料の読み取り呼び出し（0 クレジット）
- トークンの範囲に応じた一覧

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200 OK

クライアントが閲覧できるコレクションの配列。

```json
{
  "data": [
    {
      "_id": "65b9592267cc4f096dbe743d",
      "deleted": false,
      "name": "Ejemplo Ene 30",
      "project": "65b955fe0577440932c77481",
      "description": "default collection for project 65b955fe0577440932c77481",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
      "updatedAt": "2024-01-30T20:16:34.841Z",
      "createdAt": "2024-01-30T20:16:34.841Z",
      "__v": 0
    },
    {
      "_id": "65c2a9364d8e8d3917eaf383",
      "deleted": false,
      "name": "Ejemplo Feb 6",
      "project": "65c2a9271ff6bd3955eececd",
      "description": "default collection for project 65c2a9271ff6bd3955eececd",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "548574d7-748c-4a75-8838-aa9aa59b00d5",
      "updatedAt": "2024-02-06T21:48:39.240Z",
      "createdAt": "2024-02-06T21:48:39.240Z",
      "__v": 0
    }
  ]
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

## 注意事項

- **認証**: どのクライアントのコレクションが返されるかは、Bearer トークンによって決まります。
- **構造**: 成功時のレスポンスでは、配列が `data` に格納されます。
- **フィルタリング**: このエンドポイントは、認証済みクライアントが閲覧できるすべてのコレクションを返します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/face-recognition/collections
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
