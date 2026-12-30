# 人物

> 検証システム内の人物レコードと生体データを管理します

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/persons/
### 概要

**顔認識**の Persons API では、登録、検索、検証に使用する人物レコードの作成、一覧表示、取得、更新、削除を行えます。各レコードには通常、**name**、**images**（base64）、任意の属性情報、**collections**、および **`faceEncodings`** などのサーバー側フィールドが含まれます。

フィールドの完全なリファレンスは [Person オブジェクト](/verifik-ja/resources/the-person-object)をご覧ください。

### API エンドポイント

ベースパス: `https://api.verifik.co/v2/face-recognition/persons`

| アクション | メソッドとパス | ドキュメント |
| --- | --- | --- |
| 作成 | `POST /v2/face-recognition/persons` | [人物を作成](/verifik-ja/resources/create-a-person) |
| ライブネス付きで作成する | `POST /v2/face-recognition/persons/search-live-face` | [ライブネス判定付きで人物を作成](/verifik-ja/resources/create-a-person-with-liveness) |
| 名前で検索する | `GET /v2/face-recognition/persons/lookup` | [氏名による人物の照会](/verifik-ja/resources/lookup-a-person) |
| 一覧表示する | `GET /v2/face-recognition/persons` | [すべての人物を一覧表示する](/verifik-ja/resources/list-all-persons) |
| 取得 | `GET /v2/face-recognition/persons/{id}` | [人物を取得する](/verifik-ja/resources/retrieve-a-person) |
| 更新 | `PUT /v2/face-recognition/persons/{id}` | [人物を更新する](/verifik-ja/resources/persons/update-a-person) |
| 削除 | `DELETE /v2/face-recognition/persons/{id}` | [人物を削除](/verifik-ja/resources/persons/delete-a-person) |

### 人物のステータス（`status` フィールド）

一覧表示／フィルターでよく使う値:

- **`active`** — 登録済みで、照合フローで使用可能
- **`inactive`** — 新しい操作には使用されない
- **`pending`** — レコードの処理または承認が完了していない

### ユースケース

- **オンボーディング** — 身分証の撮影またはライブ撮影のフローからユーザーを登録します
- **重複排除** — 重複を作成する前に、ライブネスと検索のフローで確認します
- **アクセスと不正対策** — コレクションまたはプロジェクトごとにギャラリーを管理します
