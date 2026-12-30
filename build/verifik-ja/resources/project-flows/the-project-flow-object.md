# Project Flow オブジェクト

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/project-flows/the-project-flow-object/
### 概要

Project Flow オブジェクトは、Verifik におけるプロジェクトのフロー設定を表します。プロジェクトフローは、Verifik がパスワードレス認証とライブネス検知の技術を使って検証を行う際に使用する、さまざまなデータ項目を定義します。

### 属性

#### `project`
**型:** string（参照 ID）
**必須:** はい

project は、プロジェクトが正しく作成されたときに生成される `_id` です。

#### `type`
**型:** String
**必須:** はい

タイプは、このプロジェクトフローで生成するサービスの種類を決定します。次のいずれかです。
* `"login"` - 既存ユーザーがシステムにアクセスするためのもの
* `"onboarding"` - 新規ユーザーが登録してアカウントを作成するためのもの

#### `status`
**型:** String
**必須:** はい

プロジェクトフローの現在のステータス。次のいずれかです。
* `"draft"` - プロジェクトフローが下書き状態
* `"active"` - プロジェクトフローが有効で、使用可能
* `"paused"` - プロジェクトフローが一時停止中

使用できるのは "active" のプロジェクトのみです。

#### `version`
**型:** Number
**必須:** いいえ

プロジェクトフローのバージョン番号。デフォルトは 1 です。

#### `name`
**型:** String
**必須:** はい

識別に使用するプロジェクトフローの名前。

#### `description`
**型:** String
**必須:** いいえ

プロジェクトフローとその目的の説明。

#### `configuration`
**型:** Object
**必須:** はい

フロー固有の設定を含む構成オブジェクト:
* `emailVerification` - メール検証の設定
* `phoneVerification` - 電話番号検証の設定
* `biometricVerification` - 生体認証の設定
* `documentVerification` - 書類検証の設定
* `securityThresholds` - セキュリティしきい値の設定
* `searchModes` - 検索モードの設定

#### `steps`
**型:** Array
**必須:** はい

フローの順序を定義するステップの配列:
* `stepType` - ステップの種類（例: "email"、"phone"、"biometric"、"document"）
* `order` - フロー内でのステップの順序
* `required` - ステップが必須かどうか
* `config` - ステップ固有の設定

#### `client`
**型:** string（参照 ID）
**必須:** はい

このプロジェクトフローを所有するクライアントへの参照。

#### `createdAt`
**型:** Date
**必須:** はい

プロジェクトフローの作成日時。

#### `updatedAt`
**型:** Date
**必須:** はい

プロジェクトフローの最終更新日時。

#### `documents`
**型:** Object
**必須:** いいえ

書類の撮影と検証の設定。`attemptLimit`、`verificationMethods`、`documentTypes`、`informationVerification`、`criminalHistoryVerification`、`screening`、`colombianBarcodeValidation`、**`documentLiveness`**（`{ enabled, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, screenReplayCalibration, printedCopyCalibration, portraitSubstitutionCalibration, digitalManipulationCalibration, includeForensicReport, saveImage }`）を含みます。

#### `liveness`
**型:** Object
**必須:** いいえ

生体ライブネスの設定: `attemptLimit`（`1`～`5`）、`minScore`（`0.52`～`0.9`）、`searchMinScore`（`0.7`～`0.95`）、`searchMode`（`"FAST" | "ACCURATE"`）、**`kycType`**（標準の生体認証 KYC と統合版の HumanID 生体キャプチャのどちらを使うかを制御）。

#### `humanAuthn`
**型:** Object
**必須:** いいえ

SmartEnroll フローに統合された **HumanID（HumanAuthn）** 設定:
* `enabled`（`Boolean`）— オンボーディング完了時のゼロ知識 HumanID 認証情報の発行を有効にします。
* `mode`（`String`）— 認証情報のモード（例: `"human_id"`、`"zk_face_proof"`）。
* `outputFormat`（`String`）— 出力形式（例: `"qr_code"`、`"raw"`）。
* `tolerance`（`String`）— 生体情報による復号の許容度（`"REGULAR"`、`"SOFT"`、`"HARD"`）。
* `publicDataKeys`（`String[]`） — HumanID アーティファクトに公開メタデータとして埋め込まれる、機微でないフィールド。
* `livenessAtCreation`（`Boolean`） — HumanID クレデンシャルの生成前に生体ライブネスを必須にします。

#### `storage`
**型:** Object
**必須:** いいえ

生成された HumanID クレデンシャルの保存先:
* `provider`（`"ipfs" | "cloud" | "none"`） — 暗号化された証明を IPFS（`"ipfs"`）または Verifik 管理のクラウドストレージ（`"cloud"`）に保存するか、保存せずに一時的に返します（`"none"`）。

#### `onboardingSettings`
**型:** Object
**必須:** いいえ

ホスト型オンボーディングの UX の動作、KYC スキップのオプション、再開リンク、完了時のリダイレクト設定。

#### `emailTemplates`
**型:** Object（言語コードをキーとするマップ）
**必須:** いいえ

言語ごとの OTP メール文面の上書き設定（例: `en`、`es`）。各エントリには `subject`、`message`、`greeting` などのフィールドを含められます。ダッシュボードのメールテンプレートエディターで言語を編集すると、そのキーに上書き内容が保存されますが、デフォルトの送信言語が設定されるわけでは**ありません**。実際の OTP メールでは、登録／メール検証リクエストの `language` が使用されます（ホスト型 SDK は登録者の UI 言語を送信します）。プレビューと**テスト送信**では、エディターで選択した言語が使用されます。

#### `emailTemplateDesign`
**型:** String
**必須:** いいえ

OTP メールのレイアウトの種類（例: `standard` または `custom`）。テンプレートのフィールドの表示方法に適用されます。言語は引き続きリクエストの `language` によって決まります。

### オブジェクトの例

```json
{
  "_id": "project_flow_123456789",
  "project": "project_123456789",
  "type": "onboarding",
  "status": "active",
  "version": 3,
  "name": "Complete Onboarding Flow",
  "description": "Full onboarding flow with email, phone, and biometric verification",
  "configuration": {
    "emailVerification": {
      "enabled": true,
      "required": true,
      "method": "verificationCode"
    },
    "phoneVerification": {
      "enabled": true,
      "required": true,
      "method": "sms",
      "countryCode": "+1"
    },
    "biometricVerification": {
      "enabled": true,
      "required": true,
      "livenessDetection": true,
      "antiSpoofing": true
    },
    "documentVerification": {
      "enabled": true,
      "required": true,
      "documentTypes": ["id", "passport", "driver_license"]
    },
    "securityThresholds": {
      "livenessScore": 0.8,
      "biometricScore": 0.85,
      "documentScore": 0.9
    }
  },
  "steps": [
    {
      "stepType": "email",
      "order": 1,
      "required": true,
      "config": {
        "verificationMethod": "verificationCode"
      }
    },
    {
      "stepType": "phone",
      "order": 2,
      "required": true,
      "config": {
        "verificationMethod": "sms"
      }
    },
    {
      "stepType": "biometric",
      "order": 3,
      "required": true,
      "config": {
        "livenessDetection": true
      }
    },
    {
      "stepType": "document",
      "order": 4,
      "required": true,
      "config": {
        "documentTypes": ["id", "passport"]
      }
    }
  ],
  "documents": {
    "attemptLimit": 3,
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    }
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": ["documentType", "country"],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  },
  "onboardingSettings": {
    "allowResume": true
  },
  "client": "client_123456789",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
