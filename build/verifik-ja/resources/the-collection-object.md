# Collection オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-collection-object/
### 概要

コレクションは、Verifik のライブネス検知サービスで生成されたすべての顔が保存される場所です。ほとんどのサービスの動作にコレクションが必要なため、API でコレクションを作成・操作する方法を理解しておくことが重要です。

### 属性

#### `name`
**型:** String
**必須:** はい

コレクションに付ける名前。

#### `description`
**型:** String
**必須:** いいえ

コレクションの用途の簡単な説明や、残しておきたいメモ。

#### `_id`
**型:** string（リソース ID）
**必須:** はい

コレクションの一意の識別子。

#### `deleted`
**型:** Boolean
**必須:** はい

コレクションが削除済みとしてマークされているかどうか（該当する場合の論理削除フラグ）。

#### `project`
**型:** string（参照 ID）
**必須:** いいえ

コレクションが特定のプロジェクトに紐付けられている場合の Project モデルへの参照。

#### `client`
**型:** string（参照 ID）
**必須:** はい

コレクションを特定のクライアントアカウントに紐付ける Client モデルへの参照。

#### `code`
**型:** String
**必須:** はい

顔エンジンを使用する API 操作で用いる、コレクションの一意のコード（UUID）。他のサービスではコレクション ID と呼ばれることもあります。

#### `createdAt`
**型:** Date
**必須:** はい

コレクションの作成日時。

#### `updatedAt`
**型:** Date
**必須:** はい

コレクションの最終更新日時。

#### `__v`
**型:** Number
**必須:** はい

コレクションドキュメントのバージョンキー。

### オブジェクトの例

```json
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
}
```
