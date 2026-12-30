# すべてのアプリログインの一覧

> 詳細な検証情報とともに、すべてのアプリログイン試行の一覧を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-app-logins/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins`

詳細な検証情報とともに、すべてのアプリログイン試行の一覧を取得します

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 取得する結果のページを指定します。デフォルトは 1 です |
| `populates[]` | `array` | No | — | 含める検証を指定する配列（例: emailValidation、phoneValidation、biometricValidation） |
| `sort` | `string` | No | `by` | 結果の並べ替えに使うフィールド。デフォルトは作成日（-createdAt）です |
| `where-existsemailValidation` | `number` | No | — | メール検証がある結果を絞り込みます（含める場合は 1） |
| `where-existsphoneValidation` | `number` | No | — | 電話検証がある結果を絞り込みます（含める場合は 1） |
| `where-existsbiometricValidation` | `number` | No | — | 生体認証がある結果を絞り込みます（含める場合は 1） |
| `likename` | `string` | No | — | 名前で結果を検索します（部分一致に対応） |

### Example Query

```json
{
  "page": 1,
  "populates[]": [
    "emailValidation",
    "phoneValidation",
    "biometricValidation"
  ],
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "66e49e46dbfa9731ceb9d477",
      "client": "613375a1eab2fe08527f81e2",
      "name": "Verifik Main Account",
      "status": "validated",
      "project": "6266193db77ccc8111730c90",
      "projectFlow": "658ed28b0990f300134d7b78",
      "type": "email",
      "emailValidation": {
        "_id": "66e49e45dbfa9731ceb9d475",
        "client": "613375a1eab2fe08527f81e2",
        "project": "6266193db77ccc8111730c90",
        "projectFlow": "658ed28b0990f300134d7b78",
        "status": "validated",
        "validationMethod": "verificationCode",
        "email": "alex.rivera@example.com",
        "emailData": {
          "firstName": "Alex Rivera",
          "title": "Acme Client App",
          "projectName": "Acme Client App",
          "contactEmail": "support@example.com",
          "logo": "https://cdn.verifik.co/projects/example-logo.png",
          "authLink": "https://access.verifik.co/sign-in/6266193db77ccc8111730c90?email=alex.rivera@example.com&otp=",
          "buttonColor": "#14AE5C",
          "buttonTxtColor": "#FFF"
        },
        "otp": "<bcrypt_hashed_otp>",
        "expiresAt": "2024-09-13T20:29:17.000Z",
        "extraParams": [],
        "type": "login",
        "redirectUrl": "https://example.com/dashboard",
        "requires2FA": false,
        "ipAddress": "::ffff:172.17.0.1",
        "updatedAt": "2024-09-13T20:19:47.927Z",
        "createdAt": "2024-09-13T20:19:18.660Z",
        "__v": 0
      }
    }
  ]
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/app-logins
```

- クエリパラメータ: `page`、`populates[]`、`sort`、`where-existsemailValidation`、`where-existsphoneValidation`、`where-existsbiometricValidation`、`likename`
