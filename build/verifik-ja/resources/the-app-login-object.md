# App Login オブジェクト

> App Login オブジェクトはユーザー認証セッションを表します

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/the-app-login-object/
### 概要

App Login オブジェクトは、Verifik におけるユーザー認証セッションを表します。ログイン試行を追跡し、特定の検証方法（メール、電話、生体認証）に紐づけます。

### 属性

#### `client`
**型:** string（参照 ID）
**必須:** はい

このログインリクエストに紐づくクライアント ID。

#### `name`
**型:** String
**必須:** いいえ

ログインセッションの名前（任意）。

#### `status`
**型:** String
**必須:** いいえ

ログインリクエストのステータス（例: pending、completed、failed）。

#### `project`
**型:** string（参照 ID）
**必須:** はい

このログインリクエストに紐づくプロジェクト ID。

#### `projectFlow`
**型:** string（参照 ID）
**必須:** はい

このログインのフロー設定を定義する ProjectFlow ID。

#### `type`
**型:** String
**必須:** はい

試行するログインの種類。次のいずれかを指定します。
* `email`
* `phone`
* `faceLiveness`

#### `emailValidation`
**型:** string（参照 ID）
**必須:** いいえ

メールによるログインの場合の、EmailValidation オブジェクトへの参照。

#### `phoneValidation`
**型:** string（参照 ID）
**必須:** いいえ

電話によるログインの場合の、PhoneValidation オブジェクトへの参照。

#### `biometricValidation`
**型:** string（参照 ID）
**必須:** いいえ

生体認証によるログインの場合の、BiometricValidation オブジェクトへの参照。

#### `face`
**型:** string（参照 ID）
**必須:** いいえ

顔認証またはライブネスチェックに使用される IdentityImage オブジェクトへの参照。

#### `accessControlLog`
**型:** string（参照 ID）
**必須:** いいえ

このログインに関連するアクセス制御の操作を記録する AccessControlLog オブジェクトへの参照。

### オブジェクトの例

```json
{
  "_id": "66e464acbad79f3a380d408f",
  "client": "5f43a1b5e4b0d51d5b6f3e57",
  "name": "Login for Project A",
  "status": "completed",
  "project": "5f43a1b5e4b0d51d5b6f3e58",
  "projectFlow": "5f43a1b5e4b0d51d5b6f3e59",
  "type": "email",
  "emailValidation": "5f43a1b5e4b0d51d5b6f3e60",
  "phoneValidation": null,
  "biometricValidation": null,
  "face": null,
  "accessControlLog": "5f43a1b5e4b0d51d5b6f3e61",
  "createdAt": "2024-09-13T16:13:32.942Z",
  "updatedAt": "2024-09-13T16:13:32.942Z"
}
```
