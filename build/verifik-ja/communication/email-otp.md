# メール OTP

> メールのワンタイムコードを POST します。実際の経路は POST /v2/communication/email です。
> Canonical docs: https://docs.verifik.co/verifik-ja/communication/email-otp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/email`

成功した送信は状態 sent のメール検証を返します。プロジェクトがすでに使うメール検証エンドポイントでコードを確認します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | メール OTP を所有するプロジェクト id。 Example: `project_id`. |
| `validationMethod` | `string` | Yes | — | manual または verificationCode。 |
| `email` | `string` | Yes | — | コードを受け取るメールボックス。不正なアドレスは 409 です。 Example: `person@example.com`. |
| `type` | `string` | Yes | — | validation、login、onboarding、oneTimeLink。 |

### Example Request Body

```json
{
  "project": "project_id",
  "validationMethod": "verificationCode",
  "email": "person@example.com",
  "type": "validation"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "email": "person@example.com",
    "status": "sent",
    "type": "validation",
    "validationMethod": "verificationCode"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (パラメータ不足)

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

#### 404 (該当なし)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (未認証)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (情報源が利用不可)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**メール OTP** はワンタイムコードを送ります。実際のメソッドは GET ではなく **POST** `https://api.verifik.co/v2/communication/email` です。本文には `project`、`validationMethod`（`manual` または `verificationCode`）、`email`、`type`（`validation`、`login`、`onboarding`、`oneTimeLink`）が必要です。任意項目は `expiresAt`、`redirectUrl`、`webhookUrl`、`identityUrl`、`requires2FA`、`ipAddress`、`language` です。

## 応答に含まれる項目

- `email` と `status`
- `type` と `validationMethod`

## 用途

- メールボックスへログインコードを送ります。
- メールで続く受付を始めます。
- 配信状態のウェブフックを付けます。

---

## API リファレンス

### 注意

- この経路は GET ではなく POST です。
- `project`、`validationMethod`、`email`、`type` は必須です。
- メールでないアドレスは 409 です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | the example body | コードが送られると 200。 |
| 必須値が無い | Omit `project` | 409 MissingParameter。 |
| 不明な値 | `email: "not-an-email"` | メール形式が不正だと 409。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/communication/email
```

- Body params: `project`, `validationMethod`, `email`, `type`
