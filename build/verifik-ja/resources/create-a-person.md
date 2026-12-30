# 人物を作成する

> 顔認識システムに新しい人物を作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

生の base64 形式の顔ポーズ 1～3 枚、メタデータ、任意のコレクション所属を指定して、Verifik の顔認識インデックスに新しい人物を登録します。

- 1～3 種類の顔の向きに対応
- 412 Returns Existing Match

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 人物の氏名。 Example: `John Doe`. |
| `images` | `string[]` | Yes | — | 1～3 枚の生の base64 顔画像（`data:` URL 接頭辞なし）。複数の向きを用意すると照合精度が向上します。 |
| `gender` | `string` | No | — | 性別コード（`M` または `F`）。 Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 形式の日付（`YYYY-MM-DD`）。 Example: `1990-01-15`. |
| `nationality` | `string` | No | — | 国籍または ISO 国コード。 Example: `US`. |
| `collections` | `string[]` | No | — | この人物を登録するコレクションの `_id` または `code` 識別子。 |
| `notes` | `string` | No | — | 自由記述のメモ（任意）。 Example: `VIP customer`. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "<collection_id_or_code>"
  ],
  "notes": "VIP customer"
}
```

### Sample Responses

#### 200 OK

Verifik の認証済みエンベロープに格納された、登録済みの人物オブジェクト。

```json
{
  "id": "PR9K1",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "6612a020a55c329bfb3f62e6"
    ],
    "notes": "VIP customer",
    "client": "6158e492dd0767a2b8b3f829",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 412 Already Enrolled

名前と date_of_birth がすでにコレクションに登録されています。既存の人物とサムネイルを返します。

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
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

- `images` は生の base64 文字列にする必要があります。ペイロードが極端に短い場合は `412:only_images_in_base64` が返されることがあります。
- `412 person_already_set` の場合、`data` に既存の人物と `thumbnails` が返されるため、そのまま更新または 1:1 検証を行えます（[名前で人物を検索する](/verifik-ja/resources/lookup-a-person)も利用できます）。
- オブジェクトの完全なスキーマは [Person オブジェクト](/verifik-ja/resources/the-person-object)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `name`、`images`（生の base64 文字列 1～3 件）。任意: `gender`、`date_of_birth`、`nationality`、`collections`、`notes`。
