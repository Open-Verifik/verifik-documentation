# アプリ登録の電話番号検証を確認する

> アプリ登録中にユーザーの電話番号へ送信された OTP を検証します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

このエンドポイントは、アプリ登録（オンボーディング）中にユーザーの電話番号へ送信されたワンタイムパスワード（OTP）を検証します。入力された OTP が正しいことを確認し、検証ステータスを更新します。このルートは、アプリ登録フローの途中にいるユーザー専用です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | 電話番号検証の作成時に使用した電話番号。スペースは処理時に自動的に削除されます Example: `62647737`. |
| `countryCode` | `string` | Yes | — | +XXX 形式の電話番号の国番号（例: パナマは +507、米国は +1）。+ に続けて 1～3 桁の数字が必要です |
| `otp` | `number` | Yes | — | ユーザーの電話番号に送信されたワンタイムパスワード（OTP） Example: `123456`. |
| `project` | `string` | No | — | プロジェクトの一意の識別子。任意。対象の検証を絞り込むのに役立ちます |
| `projectFlow` | `string` | No | — | プロジェクトフローの一意の識別子。任意。対象の検証を絞り込むのに役立ちます |
| `phoneGateway` | `string` | No | — | 使用した送信方法: sms、whatsapp、または none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "countryCode": "+507",
    "phone": "62647737",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
`App Registration Phone Validations` の検証に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

### 注意事項

- **オンボーディングフロー**: このエンドポイントは、電話番号検証がオンボーディングの一部となるアプリ登録中のユーザー専用です。
- **OTP の有効期限**: OTP には有効期限があり（通常 10 分）、所定の時間を過ぎると失効します。失効した OTP は検証できません。
- **ステータスの更新**: 検証に成功すると、電話番号検証のステータスが自動的に "validated" に更新され、追加のオンボーディングステップが開始される場合があります。
- **Webhook イベント**: 検証イベントが発生すると、追跡や連携のための Webhook 通知が送信されます。
- **顔ライブネス**: プロジェクトフローによっては、オンボーディングの一環として、電話番号検証の後に顔ライブネス検証が推奨される場合があります。
- **アプリ登録との紐付け**: このエンドポイントで検証すると、電話番号検証はユーザーのアプリ登録レコードに自動的に紐付けられます。
- **電話番号の書式**: 処理時に、電話番号のスペースは自動的に削除されます。
- **国番号の形式**: 国番号は `+XXX` の形式で指定します。X は数字です（1～3 桁）。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/phone-validations
```

- 本文パラメータ: `phone`、`countryCode`、`otp`、`project`、`projectFlow`、`phoneGateway`
