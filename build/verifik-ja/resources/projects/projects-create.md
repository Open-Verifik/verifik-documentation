# プロジェクトの作成

> 新しい KYC プロジェクトを作成します（プロジェクトフローの設定は任意）
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/projects/projects-create/

### Endpoint

**POST** `https://api.verifik.co/v3/projects`

詳細な設定を備えた新しい KYC プロジェクトを作成します。最小限のフィールドで基本的なプロジェクトを作成することも、1 回のリクエストにプロジェクトフローの完全な設定を含めることもできます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | プロジェクト名（最大 60 文字） Example: `My KYC Project`. |
| `allowedCountries` | `array` | Yes | — | 登録を許可する国。国名（例: "United States"）を指定するか、すべての国を許可する場合は "All" を指定します。受け付ける書類は、引き続きプロジェクトフローで国ごとに設定します。 |
| `defaultLanguage` | `string` | No | `en` | リクエストで language が省略された場合に、登録者の UI／OTP に使用されるデフォルトの言語（例: en、es）。デフォルト: "en"。 |
| `contactEmail` | `string` | Yes | — | 連絡先メールアドレス（有効なメール形式） Example: `admin@example.com`. |
| `privacyUrl` | `string` | Yes | — | プライバシーポリシーの URL（有効な URL 形式） Example: `https://example.com/privacy`. |
| `termsAndConditionsUrl` | `string` | Yes | — | 利用規約の URL（有効な URL 形式） Example: `https://example.com/terms`. |
| `dataProtection` | `object` | Yes | — | データ保護責任者の情報 |
| `identifier` | `string` | No | — | プロジェクトの識別子 |
| `currentStep` | `number` | No | — | 現在の設定ステップ |
| `lastStep` | `number` | No | — | 最後に完了したステップ |
| `demoMode` | `boolean` | No | — | テスト用にデモモードを有効にする |
| `demoOTP` | `string` | No | — | デモ OTP（6 桁） - 指定しない場合は自動生成されます |
| `branding` | `object` | No | — | プロジェクトのブランディング設定 |
| `projectFlow` | `object` | No | — | プロジェクトフローの設定 |
| `projectFlowType` | `string` | No | — | プロジェクトフローの種類（projectFlow を指定する場合は必須） |

### Example Request Body

```json
{
  "name": "My KYC Project",
  "allowedCountries": [
    "United States"
  ],
  "contactEmail": "admin@example.com",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "dataProtection": {
    "name": "John Doe",
    "email": "dpo@example.com",
    "address": "123 Main St",
    "city": "New York",
    "country": "United States",
    "postalCode": "10001"
  }
}
```

### Sample Responses

#### 201

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": null,
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 0,
    "lastStep": 0,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "bgColor": "#01236D",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#B2BDD3",
      "buttonTxtColor": "#FFFFFF",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#000000",
      "logo": null,
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid request body",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 409

```json
{
  "message": "Country not supported. contact support to help you include your country to our list.",
  "code": "MissingParameter",
  "status": 409,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### データ保護オブジェクト

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `name` | string | はい | DPO の氏名 |
| `email` | string | はい | DPO のメールアドレス（有効なメール形式） |
| `address` | string | はい | 主な住所 |
| `address2` | string | No | 副住所 |
| `city` | string | はい | 都市 |
| `country` | string | はい | 国 |
| `postalCode` | string | はい | 郵便番号（3～12 文字。英数字、スペース、ハイフンを使用可） |

#### プロジェクトフローオブジェクト

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `target` | string | はい | 対象者（`personal`） |
| `type` | string | はい | フローの種類（`onboarding`） |
| `signUpForm` | object | No | 登録フォームの設定 |
| `documents` | object | No | 書類検証の設定 |
| `liveness` | object | No | 生体認証の設定 |
| `steps` | object | No | ステップの設定 |
| `integrations` | object | No | 連携設定 |

### 注意事項

- **デモモード**: `demoOTP` を指定せずに `demoMode: true` とした場合、ランダムな 6 桁の OTP が自動生成されます。開発環境では、デモモードが自動的に有効になります。
- **プロジェクトフロー**: 本番環境で使用する場合は、整合性を確保するため、projectFlow の設定を含む完全なプロジェクトを 1 回のリクエストで作成してください。
- **検証**: すべてのフィールドが検証されます。必須フィールドの不足や無効な値は検証エラーになります。
- **データ保護**: `postalCode` は 3～12 文字の英数字で指定します。スペースとハイフンも使用できます。
- **書類の種類**: `steps.document` が "skip" でない場合、`verificationMethods` と `documentTypes` は必須です。
- **ライブネス**: `minScore` の範囲: 0.52–0.9、`searchMinScore` の範囲: 0.7–0.95。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v3/projects
```

- 本文パラメータ: `name`、`allowedCountries`、`defaultLanguage`、`contactEmail`、`privacyUrl`、`termsAndConditionsUrl`、`dataProtection`、`identifier`、`currentStep`、`lastStep`、`demoMode`、`demoOTP`、`branding`、`projectFlow`、`projectFlowType`
