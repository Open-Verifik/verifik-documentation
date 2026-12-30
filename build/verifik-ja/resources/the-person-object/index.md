# Person オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-person-object/
### 概要

Person オブジェクトは、顔認識システム内の個人を表します。Verifik プロジェクト内の人物の管理・追跡に必要な情報がすべて含まれています。

### 属性

#### `name`

**型:** String
**必須:** 必須

データベースに追加する人物の名前。

#### `gender`

**型:** String
**必須:** 必須

データベースに追加する人物の性別。使用できる値: `M`（男性）または `F`（女性）。

#### `date_of_birth`

**型:** Object
**必須:** 必須

データベースに追加する人物の生年月日。

#### `nationality`

**型:** String
**必須:** 必須

データベースに追加する人物の国籍。

#### `images`

**型:** String の配列
**必須:** 必須

顔認識に使用する Base64 エンコード済みの画像。複数の画像を指定すると認識精度を高められます。

#### `collections`

**型:** string の配列（参照 ID）
**必須:** 任意

この人物に関連するコレクション ID の配列。コレクションを使うと人物をグループに整理できます。

#### `notes`

**型:** String
**必須:** 任意

人物に関する補足メモ。

#### `client`

**型:** string（参照 ID）
**必須:** 必須

この人物レコードを所有するクライアントへの参照。

#### `status`

**型:** String
**必須:** 任意

人物レコードのステータス。次のいずれかです。

* `active` - 人物がシステム内で有効
* `inactive` - 人物が無効
* `pending` - 人物レコードが承認待ち

#### `faceEncodings`

**型:** Array
**必須:** 任意

顔認識のために算出された顔エンコーディング（自動生成されます）。

#### `createdAt`

**型:** Date
**必須:** 必須

人物レコードの作成日時。

#### `updatedAt`

**型:** Date
**必須:** 必須

人物レコードの最終更新日時。

### オブジェクトの例

```json
{
  "_id": "person_123456789",
  "name": "John Doe",
  "gender": "M",
  "date_of_birth": {
    "year": 1990,
    "month": 1,
    "day": 15
  },
  "nationality": "US",
  "images": [
    "base64_encoded_image_1",
    "base64_encoded_image_2"
  ],
  "collections": ["collection_123456789"],
  "notes": "VIP customer",
  "client": "client_123456789",
  "status": "active",
  "faceEncodings": [
    "face_encoding_1",
    "face_encoding_2"
  ],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 関連エンドポイント

- [人物を作成](/verifik-ja/resources/create-a-person)
- [ライブネス判定付きで人物を作成](/verifik-ja/resources/create-a-person-with-liveness)
- [すべての人物を一覧表示する](/verifik-ja/resources/list-all-persons)
- [人物を取得する](/verifik-ja/resources/retrieve-a-person)
- [人物を更新する](/verifik-ja/resources/persons/update-a-person)
- [人物を削除](/verifik-ja/resources/persons/delete-a-person)
