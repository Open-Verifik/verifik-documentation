# チェックリストを更新

> Check List を更新する。省略したフィールドは現在の値のまま
> Canonical docs: https://docs.verifik.co/verifik-ja/check-list/update-a-check-list/

### Endpoint

**PUT** `https://api.verifik.co/v2/check-lists/{id}`

更新後のリストを返します。ユーザーがサービス（featureCodes）を追加・削除するとき、名前を変えるとき、status を設定するときに使います。無効な id と他のクライアントのリストは 404 です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 作成または一覧から得た Check List の ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 表示名。トリム済み、1〜150 文字。 |
| `countries` | `string[]` | No | — | 国名。送ると保存済みリストを置き換えます。 |
| `domains` | `string[]` | No | — | people、vehicles、および/または businesses。送ると保存済みリストを置き換えます。 |
| `featureCodes` | `string[]` | No | — | AppFeature の code。送ると保存済みリストを置き換えます。 |
| `status` | `string` | No | — | draft または active。整理用ラベルのみ。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "featureCodes": [
    "co-cedula",
    "cl-rut"
  ],
  "domains": [
    "people"
  ]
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

自分が所有する Check List を更新します。変えたいフィールドだけ送ってください。省略したフィールドは現在の値のままです。マージ後のドキュメントは再バリデーションされるため、マージ後も `name` が必要です。

変更の保存は照会を実行せず、クレジットも消費しません。Smart-Agent では作成後に国はロックされますが、この API は新しい `countries` 配列を送れば受け付けます。

### Notes

- 省略したフィールドは現在の値のままです。`featureCodes` を送ると配列全体が置き換わります。コードのパッチマージではありません。
- マージ後、Joi は依然として `name` を要求します。名前を空にすると `ValidationError` で失敗します。
- 不明な `featureCodes` は `409`（`check_list_invalid_feature`）です。
- マージ後の `countries` の外にあるフィーチャーは、世界向けであるか `countries` が空でない限り `409`（`check_list_feature_country_mismatch`）です。
- 更新はクレジットを消費しません。保存したコードの実行はカタログ呼び出しです。SmartBatch は別製品です。
- 製品の手順: [Check List](/verifik-ja/check-list)。

プレーンテキスト Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
- Body params: `name`, `countries`, `domains`, `featureCodes`, `status`
