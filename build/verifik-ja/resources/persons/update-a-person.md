# 人物を更新する

> 顔認識システム内の既存の人物レコードを更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

MongoDB の _id を指定して、登録済みの人物を部分的に更新します。変更したいフィールドだけを送信してください。images を送信すると、登録済みの顔セット全体が置き換えられます。

- 部分更新に対応
- images[] で登録済みのポーズを置き換え

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 人物の MongoDB `_id`。 Example: `person_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 氏名（数字はサーバー側で削除される場合があります）。 Example: `John Doe Updated`. |
| `images` | `string[]` | No | — | 生の base64 形式の顔画像 1～3 枚。登録済みのすべての顔をこのセットで**置き換えます**（追加はされません）。 |
| `gender` | `string` | No | — | 性別コード（`M` または `F`）。 Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 形式の日付（`YYYY-MM-DD`）。 Example: `1990-01-15`. |
| `nationality` | `string` | No | — | 国籍または国コード。 Example: `US`. |
| `collections` | `string[]` | No | — | 人物に関連付けるコレクション ID。 |
| `notes` | `string` | No | — | 自由記述のメモ。 Example: `Updated VIP customer`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "notes": "Updated VIP customer"
}
```

### Sample Responses

#### 200 OK

更新された人物オブジェクト。

```json
{
  "id": "PU4R2",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "collections": [
      "collection_123456789"
    ],
    "notes": "Updated VIP customer",
    "status": "active",
    "updatedAt": "2024-01-16T14:20:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

## 注意事項

- 部分的な更新に対応しています。変更しないフィールドは省略してください。
- `images` を送信すると、登録済みのすべてのポーズが**置き換えられます**。両方を残したい場合は、既存のポーズも新しいポーズと一緒に含めてください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。任意の本文: `name`、`images`、`gender`、`date_of_birth`、`nationality`、`collections`、`notes`。
