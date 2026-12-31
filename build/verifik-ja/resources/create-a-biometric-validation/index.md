# 生体認証検証を作成する

> POST /v2/biometric-validations で新しい生体認証検証リクエストを作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

検証、ログイン、オンボーディング、ワンタイムリンクの各フローで、顔認識とパッシブライブネス検知により本人確認を行う生体認証検証セッションを作成します。

- SmartAccess と SmartEnroll に対応
- メールリンクと Webhook（任意）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | この生体認証検証を実行するプロジェクトの一意の ObjectId。 Example: `project_123456789`. |
| `projectFlow` | `string` | Yes | — | プロジェクトフロー設定の一意の ObjectId。 Example: `flow_123456789`. |
| `identifier` | `string` | Yes | — | ユーザーまたはセッションの一意の識別子（メール、電話番号、または独自のユーザー ID）。 Example: `user@example.com`. |
| `type` | `string` | Yes | — | 検証フローの種類（`validation`、`login`、`onboarding`、または `oneTimeLink`）。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | — | 検証セッションの有効期限を示す ISO-8601 タイムスタンプ（任意）。 Example: `2026-12-15T11:30:00Z`. |
| `redirectUrl` | `string` | No | — | 完了後のリダイレクト URL（任意）。 Example: `https://example.com/success`. |
| `webhookUrl` | `string` | No | — | 完了通知を受け取る Webhook URL（任意）。 Example: `https://example.com/webhook`. |
| `requires2FA` | `boolean` | No | `false` | 二要素認証が必要かどうか。 |
| `ipAddress` | `string` | No | — | エンドユーザーのクライアント IP アドレス（任意）。 Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | `false` | 検証リンクをメールで送信するためのフラグ（任意）。 |
| `email` | `string` | Conditional | — | 受信者のメールアドレス（`sendViaEmail` が `true` の場合は必須）。 Example: `user@example.com`. |
| `language` | `string` | No | `en` | メールテンプレートの言語（`en` または `es`）。 Values: `en`, `es`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2026-12-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

生体認証セッションが作成されました。

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "new",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2026-12-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:30:00Z"
  }
}
```

#### 409 MissingParameter

必須パラメータがないか、無効です。

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

## `type` の値

- `validation` — 一般的な生体による本人確認。
- `login` — ユーザー認証時の生体認証。
- `onboarding` — ユーザー登録時の生体認証。
- `oneTimeLink` — ホスト型のワンタイム生体認証リンク。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/biometric-validations
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `project`、`projectFlow`、`identifier`、`type`（`validation` | `login` | `onboarding` | `oneTimeLink`）。
