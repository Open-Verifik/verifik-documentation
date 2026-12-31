# アプリ登録のステータスを同期

> アプリ登録プロセスのステータスとステップを更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/sync-app-registration-status/

### Endpoint

**PUT** `https://api.verifik.co/v2/app-registrations/{id}/sync`

App Registration Sync エンドポイントは、アプリ登録プロセスのステータスとステップを更新します。特定の条件や基準が満たされたときに登録ステータスを同期するのに便利です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 同期するアプリ登録レコードの一意の識別子。アプリ登録の作成時に返される _id です |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step` | `string` | Yes | — | 更新するステップを指定します。有効な値: skipKYC、instructions、signUpForm、basicInformation、document、liveness、form、end |
| `status` | `string` | Yes | — | 登録の新しいステータス。有効な値はステップによって異なります。skipKYC の場合: COMPLETED_WITHOUT_KYC。instructions、signUpForm、basicInformation、document、liveness、form の場合: ONGOING。end の場合: COMPLETED、FAILED、または NEEDS_MANUAL_VERIFICATION |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "step": "end",
  "status": "COMPLETED"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "mandatory",
      "liveness": "mandatory",
      "form": "skip"
    },
    "appRegistrationId": "507f1f77bcf86cd799439011",
    "status": "ONGOING"
  }
}
```

#### 409

```json
{
  "code": "Conflict",
  "message": "signUpForm_validation_not_passed"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 500

```json
{
  "code": "step_not_supported",
  "message": "500:step_not_supported"
}
```

> **WARNING**
`Sync` の実行に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

### ステップの選択肢とステータスの組み合わせ

#### `skipKYC` ステップ

**ステータス:** `COMPLETED_WITHOUT_KYC`

**説明:** KYC 検証をスキップします

**処理内容:**
- 登録フォームの要件を検証
- KYC のステップが必須でない場合、ステータスを ONGOING に更新します
- HubSpot 連携にデータを送信します
- トークンを含むサインアップフォームのレスポンスを返します

**注:** このステップは、プロジェクトフローの設定で KYC のステップ（basicInformation、document、form、liveness）がいずれも "mandatory" に設定されていない場合にのみ機能します。

> **WARNING**
**重要**: `skipKYC` ステップは、ユーザーがシステムにログインするために必要な認証トークンを発行するため、`onboarding` タイプのフローでは不可欠です。ユーザーはこのトークンでアプリケーションにアクセスします。

#### `instructions` ステップ

**ステータス:** `ONGOING`

**説明:** 説明の表示に進みます

**処理内容:**
- ステータスを ONGOING に更新します
- フローの次のステップに進みます

#### `signUpForm` ステップ

**ステータス:** `ONGOING`

**説明:** サインアップフォームに進みます

**処理内容:**
- 登録フォームの要件を検証
- ステータスを ONGOING に更新します
- トークンを含むサインアップフォームのレスポンスを返します

#### `basicInformation` ステップ

**ステータス:** `ONGOING`

**説明:** 基本情報に進みます

**処理内容:**
- ステータスを ONGOING に更新します
- フローの次のステップに進みます

#### `document` ステップ

**ステータス:** `ONGOING`

**説明:** 書類の検証に進みます

**処理内容:**
- ステータスを ONGOING に更新します
- トークンを含むサインアップフォームのレスポンスを返します

#### `liveness` ステップ

**ステータス:** `ONGOING`

**説明:** ライブネス検証に進みます

**処理内容:**
- ステータスを ONGOING に更新します
- トークンを含むライブネスのレスポンスを返します

#### `form` ステップ

**ステータス:** `ONGOING`

**説明:** フォームの入力に進みます

**処理内容:**
- ステータスを ONGOING に更新します
- フローの次のステップに進みます

#### `end` ステップ ⭐ **オンボーディングフローでは不可欠**

**ステータス:** `COMPLETED`、`FAILED`、または `NEEDS_MANUAL_VERIFICATION`

**説明:** 登録を正常に完了する

**処理内容:**
- **必須のフィールドと検証項目をすべて確認します**
- **ステータスを COMPLETED、FAILED、または NEEDS_MANUAL_VERIFICATION に更新します**
- **ユーザーのログイン用の認証トークンを返します**
- 完了データを HubSpot 連携に送信します
- Webhook イベントを発火

> **WARNING**
**重要**: `end` ステップは、ユーザーがシステムにログインするために必要な認証トークンを発行するため、`onboarding` タイプのフローでは不可欠です。このステップを完了しないと、ユーザーは自分のアカウントにアクセスできません。

### 注意事項

- **ホスト型の再開 URL ではありません**: このエンドポイントは、有効なセッションの**内部で**ステップとステータスを更新します。`https://access.verifik.co/verify/{projectId}?token=...` は発行しません。ユーザーをホスト型 SmartEnroll に戻すには、[アプリ登録リンクの再送信](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)を使用してください。
- **トークンの生成**: ユーザー認証用トークンの生成が保証されるのは `end` ステップだけです
- **検証要件**: 各ステップには、満たすべき固有の検証要件がある場合があります
- **KYC スキップの条件**: KYC をスキップできるのは、必須の検証ステップが設定されていない場合のみです
- **Webhook 連携**: プロジェクトフローで設定されている場合、すべてのステータス変更で Webhook イベントが発生します
- **ステータス遷移の制御**:
  - `ONGOING` - 登録プロセスを次のステップに進めます
  - `COMPLETED` - 登録を完了し、フルアクセスを付与します
  - `FAILED` - 登録を失敗として記録するが、アクセストークンは発行
  - `NEEDS_MANUAL_VERIFICATION` - 完了前に人による確認が必要

### 一般的なユースケース

- **登録の完了**: ユーザー登録を完了するには、`end` ステップを `COMPLETED` ステータスで使用します
- **検証のスキップ**: 適切な場合は、`skipKYC` ステップで検証要件を省略します
- **手動審査**: 要確認とされた登録には、`end` ステップを `NEEDS_MANUAL_VERIFICATION` ステータスで使用します
- **ステップの進行**: 中間ステップを使用して、ユーザーを登録フローに沿って進めます

このエンドポイントではアプリ登録プロセスを包括的に制御でき、ユーザーの進行管理、例外ケースへの対応、オンボーディングフローでの適切な認証トークンの生成が可能です。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

- パスパラメータ: `id`
- 本文パラメータ: `step`、`status`
