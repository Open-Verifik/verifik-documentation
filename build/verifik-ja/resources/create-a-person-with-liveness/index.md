# ライブネス付きで人物を作成する

> ライブネス検証、重複を確認する顔検索、既存の一致人物への任意の統合を行って、人物を登録します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-person-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

パッシブ顔ライブネス検証、対象コレクションに対する 1:N の類似度による重複排除、人物の作成を 1 回のアトミックな呼び出しにまとめて、人物を登録します。

- ライブネス + 1:N 重複排除 + 登録
- 重複防止（409）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 氏名（数字はサーバー側で削除されます）。 Example: `Jane Doe`. |
| `images` | `string[]` | Yes | — | 生の base64 顔画像（`data:` URL 接頭辞なし）。 |
| `gender` | `string` | Yes | — | 性別コード（`M` または `F`）。 Values: `M`, `F`. |
| `date_of_birth` | `string` | Yes | — | 生年月日（`YYYY-MM-DD`）。 Example: `1990-01-15`. |
| `collection_id` | `string` | Yes | — | 登録先であり、重複確認の対象となるコレクションの一意の `_id`。 Example: `65b9592267cc4f096dbe743d`. |
| `liveness_min_score` | `number` | Yes | — | 最小ライブネススコア（`0.5`–`1.0`）。 Example: `0.65`. |
| `min_score` | `number` | Yes | — | 内部の重複排除検索で使用する顔一致スコアの最小値（`0.5`～`1.0`）。 Example: `0.8`. |
| `search_mode` | `string` | Yes | — | 検索エンジンのモード（`FAST` または `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `nationality` | `string` | No | — | 国籍（任意）。 Example: `CO`. |

### Example Request Body

```json
{
  "name": "Jane Doe",
  "gender": "F",
  "date_of_birth": "1990-01-15",
  "nationality": "CO",
  "collection_id": "65b9592267cc4f096dbe743d",
  "liveness_min_score": 0.65,
  "min_score": 0.8,
  "search_mode": "FAST",
  "images": [
    "<base64>",
    "<base64>"
  ]
}
```

### Sample Responses

#### 200 OK

ライブネスに合格し、重複が見つからなかったため、人物が登録されました。

```json
{
  "id": "PL8A2",
  "data": {
    "_id": "65175da13e81e4fabc12345",
    "name": "Jane Doe",
    "gender": "F",
    "date_of_birth": "1990-01-15T00:00:00.000Z",
    "collections": [
      "65b9592267cc4f096dbe743d"
    ],
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T20:16:34.841Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Duplicate / Liveness

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 注意事項

- ルートは `POST /v2/face-recognition/persons/search-live-face` です（`/persons/liveness` ではありません）。
- `collection_id` は 1 つのコレクションの `_id` です（`collections` 配列ではありません）。
- `liveness_min_score` と `min_score` は `0.5` から `1` の範囲、`search_mode` は `FAST` または `ACCURATE` にする必要があります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `name`、`images`、`gender`、`date_of_birth`、`collection_id`、`liveness_min_score`、`min_score`、`search_mode`。
