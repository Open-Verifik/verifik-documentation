# 生体検証を削除

> DELETE /v2/biometric-validations/{id} を使用して生体検証レコードを完全削除し、App Registration および Person との紐付けを解除します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-biometric-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

アプリ登録に関連付けられた生体認証検証を完全に削除し、biometricValidation と person の両方の参照を解除します。これにより、ユーザーの再登録やデータの完全消去が可能になります。

- 元に戻せない完全削除
- AppRegistration と Person の関連付けを解除

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除するアプリ登録／生体認証検証の 24 文字の 16 進数 ObjectId。 Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

生体認証検証が削除され、アプリ登録との紐付けが解除されました。

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

トークンに必須の `appRegistrationId` クレームまたは削除権限がありません。

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

関連するアプリ登録または生体認証検証が見つかりません。

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: 元に戻せない操作**
生体認証検証を削除すると、生体認証レコードが完全に削除され、関連する `AppRegistration` の `biometricValidation` リンクが消去されます。

プレーンテキストの Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- ヘッダー: `Accept: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。
