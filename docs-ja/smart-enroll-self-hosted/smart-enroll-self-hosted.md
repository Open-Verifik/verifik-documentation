---
id: smart-enroll-self-hosted
title: "SmartEnroll: Self Hosted"
sidebar_label: "SmartEnroll：セルフホスト"
description: "独自の KYC・オンボーディングフローのための SmartEnroll 機能へのプログラムアクセス"
slug: /smart-enroll-self-hosted
---

import { ClipboardList, Workflow, Palette, Link as LinkIcon, BarChart3, Shield } from 'lucide-react';
import CodeExamples from '@site/src/components/CodeExamples';
import ThemeToggle from '@site/src/components/ThemeToggle';

# SmartEnroll: Self-Hosted

**SmartEnroll API** は SmartEnroll の全機能へのプログラムアクセスを提供し、既存システムとスムーズに連携する独自の KYC・オンボーディングフローを構築できます。ユーザー体験をより細かく制御したい企業や、既存アプリにオンボーディングを組み込みたい企業に最適です。

## 概要

SmartEnroll API を使うと、KYC（Know Your Customer）プロジェクトをプログラムで作成・管理でき、画面版と同じ強力な検証機能を API で完全に制御できます。バージョン 3 では段階的で簡潔な設定手順が導入され、柔軟性と制御性を保ちながら独自のオンボーディングフローを作りやすくなりました。

個人（個人 KYC）でも企業（法人 KYB）でも、SmartEnroll API は、ユーザー情報の収集、書類の検証、生体チェック、既存システムとの連携を体系的に行えます。

## 主な機能

<div className="features-grid">
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><ClipboardList size={20} style={{display: 'inline', marginRight: '8px'}} />Project Management</h3>
      </div>
      <div className="card__body">
        <p>Create and manage KYC projects with full control over configuration, branding, and verification steps.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Workflow size={20} style={{display: 'inline', marginRight: '8px'}} />Project Flows</h3>
      </div>
      <div className="card__body">
        <p>Configure verification flows with document scanning, biometric verification, and background checks.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable project branding to match your brand identity and user experience requirements.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><LinkIcon size={20} style={{display: 'inline', marginRight: '8px'}} />API Integration</h3>
      </div>
      <div className="card__body">
        <p>Seamless integration with your existing systems through RESTful APIs and webhook notifications.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><BarChart3 size={20} style={{display: 'inline', marginRight: '8px'}} />Real-time Updates</h3>
      </div>
      <div className="card__body">
        <p>Step-by-step project configuration with real-time updates and validation feedback.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px'}} />Security First</h3>
      </div>
      <div className="card__body">
        <p>Enterprise-grade security with JWT authentication and comprehensive data protection compliance.</p>
      </div>
    </div>
  </div>
</div>

---

## はじめに

### 認証

すべての API リクエストには有効な JWT トークンが必要です。Authorization ヘッダーにトークンを含めてください。

```http
Authorization: Bearer <your_jwt_token>
```

### ベース URL

-   **本番環境とサンドボックスモード**: `https://api.verifik.co`

:::tip サンドボックスモード
ステージングやサンドボックス専用のホストはありません。SmartEnroll API の呼び出し先はすべて `https://api.verifik.co` です。クレジットを消費せずにテストするには、Smart-Agent でアカウントの**サンドボックスモード**を有効にしてください。[MAU の計測とサンドボックスモード](/verifik-ja/access/usage-mau-and-sandbox)をご覧ください。
:::

### クイックスタートの例

API ですべてのプロジェクトを一覧表示する簡単な例です。

<CodeExamples
url="/v3/projects"
method="GET"
query={{
  page: 1,
  limit: 10
}}
/>

### API リソース

SmartEnroll API は、主に 2 つのリソースを提供します。

#### プロジェクト

設定、ブランディング、検証項目を完全に制御しながら KYC プロジェクトを管理します。

-   **[プロジェクト一覧](/verifik-ja/resources/projects/list-all-projects)** - すべてのプロジェクトを取得
-   **[プロジェクトを取得](/verifik-ja/resources/projects/retrieve-a-project)** - プロジェクトの詳細を取得
-   **[プロジェクトの作成](/verifik-ja/resources/projects/projects-create)** - 新しいプロジェクトを作成
-   **[プロジェクトを更新](/verifik-ja/resources/projects/update-a-project)** - プロジェクトの設定を更新
-   **[プロジェクトの削除](/verifik-ja/resources/projects/projects-delete)** - プロジェクトを削除

#### プロジェクトフロー

検証フローを設定し、プロジェクト固有の設定を管理します。

-   **[プロジェクトフローを更新](../resources/project-flows/project-flows-update)** - 検証フローの設定を更新
-   **[プロジェクトフローの削除](../resources/project-flows/project-flows-delete)** - プロジェクトフローを削除

---

## レスポンス形式

API のレスポンスはすべて一貫した形式です。

### 成功時のレスポンス

```json
{
    "data": {
        // Response data
    },
    "total": 0,
    "limit": 0,
    "page": 0,
    "pages": 0
}
```

### エラー時のレスポンス

```json
{
    "message": "Error description",
    "code": "ERROR_CODE"
}
```

---

## レート制限

-   **プロジェクト操作**: ユーザーごとに 1 分あたり 100 リクエスト
-   **プロジェクトフロー操作**: ユーザーごとに 1 分あたり 50 リクエスト
-   **書類検証**: 1 ユーザーあたり毎分 20 リクエスト
-   **生体認証**: 1 ユーザーあたり毎分 10 リクエスト
-   **身元調査**: ユーザーごとに 1 分あたり 5 リクエスト

---

## KYC プロジェクトの作成

SmartEnroll バージョン 3 では、個人 KYC（Know Your Customer）プロジェクトを 6 つのステップで作成します。各ステップは前のステップを土台とし、オンボーディングフローを段階的に設定できます。

### プロジェクトの対象について

始める前に、2 種類のプロジェクトを理解しておくことが重要です。

-   **個人（KYC）** - 個人ユーザーのオンボーディング向け
-   **法人（KYB）** - 企業とその法定代理人のオンボーディング向け _（別のドキュメントで説明）_

このガイドでは**個人 KYC プロジェクト**を扱います。

---

## ステップ 1: 基本設定

最初のステップでは KYC プロジェクトの土台を作ります。プロジェクトの基本情報、コンプライアンス情報、プライバシー規制で求められるデータ保護設定が含まれます。

### 設定する内容

-   **プロジェクト名** - KYC プロジェクトの内容がわかる名前
-   **許可する国** - ユーザーがオンボーディングを完了できる国。具体的な国名、またはすべて許可する場合は `"All"` を使用します。この許可リストは書類の受付設定（ステップ 3）とは別です。
-   **連絡先メール** - プロジェクト関連の連絡に使うメールアドレス
-   **プライバシーと利用規約の URL** - プライバシーポリシーと利用規約へのリンク
-   **データ保護情報** - データ保護責任者の情報（GDPR 準拠に必要）

### Example: Create a Basic Project

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["All"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    target: "personal"
  }}
/>

:::tip データ保護情報
`dataProtection` フィールドは、GDPR などのプライバシー規制に準拠するために必須です。データ保護責任者またはプライバシー窓口の正確な情報を入力してください。
:::

---

## ステップ 2: 登録フォーム

オンボーディング開始時にユーザーから収集する情報を設定します。このステップで、書類検証前の初期データ収集を決めます。

### 設定する内容

-   **氏名の収集** - ユーザーの氏名を収集するか（必須）
-   **氏名の形式** - 1 つの欄、または名と姓に分けて収集
-   **メールの収集** - メールアドレスを収集・確認するか
-   **メールゲートウェイ** - 確認メールの送信方法（Mailgun またはなし）
-   **電話番号の収集** - 電話番号を収集・確認するか
-   **電話ゲートウェイ** - 認証コードの送信方法（SMS、WhatsApp、両方、またはなし）
-   **追加フィールド** - 業務に合わせたカスタムフィールド
-   **プライバシーと規約の表示** - 同意チェックボックスを表示するか

### Example: Configure Sign-Up Form

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info 氏名の形式オプション

-   **together** - 氏名を 1 つの欄で入力（例: "John Doe"）
-   **separate** - 名と姓を別々の欄で入力

地域の要件とユーザー体験の方針に応じて選択してください。
:::

---

## ステップ 3: 書類検証

ユーザーが本人確認書類を検証する方法を設定します。KYC への準拠と本人確認に欠かせないステップです。

### 設定する内容

-   **書類ステップの要否** - 書類検証を必須、任意、省略のいずれにするか
-   **試行回数の上限** - アップロードの最大回数（1～5）
-   **書類の種類** - 国ごとに受け付ける書類（政府発行 ID、パスポート、運転免許証）
-   **検証方法** - 書類の検証方法（スキャン、アップロード、または両方）
-   **高度な検証** - 情報確認、スクリーニング、犯罪歴などの追加チェック

### 書類のカテゴリ

個人 KYC では、次の書類の種類を設定できます。

-   **government_id** - 政府発行の身分証
-   **passport** - 国際パスポート
-   **license** - 運転免許証

### Example: Configure Document Verification

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        document: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              },
              {
                active: true,
                documentCategory: "license",
                documentTemplates: []
              }
            ]
          },
          {
            country: "Canada",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::warning 国ごとの書類の種類
書類ステップを省略しない場合、各国に少なくとも 1 つの有効な書類設定が必要です。各国でよく使われる書類に合わせて設定してください。`allowedCountries` の `"All"` では `documentTypes` の行は自動作成**されません**。国ブロックを 1 つずつ追加してください。
:::

:::info 空のカタログと未完了の設定の違い
カタログが空というメッセージは、その**国 + カテゴリ**に承認済みのプロンプトテンプレート（グローバルの `World` テンプレートを含む）がないことを意味します。たとえば**米国**には `government_id` のテンプレートがないことが多い一方、`license` には多くの州の運転免許証があります。設定不完全のエラーは、国の行の `country` が空か、有効なカテゴリに有効なテンプレートがないことを示します。すべての行で国を選び、空のカテゴリは無効のままにしてください。
:::

:::tip 言語と OTP メール
プロジェクトに `defaultLanguage`（例: `"es"`）を設定すると、`language` が省略された場合に、新しい登録者と OTP メールにその言語が使われます。API でアプリ登録やメール検証を作成する際に、`language: "es"` を明示的に渡すこともできます。ホスト型 SmartEnroll SDK はプロジェクトのデフォルト言語を使い、その後 OTP リクエストに登録者の画面で有効な言語を送信します。メールテンプレートエディターでスペイン語の文面を変更しても、上書き分だけが保存されます。
:::

### ステップの要件

-   **mandatory** - 続行するには書類検証の完了が必要
-   **optional** - ユーザーは書類検証をスキップ可能
-   **skip** - 書類検証はフローに含まれません

---

## ステップ 4: ライブネス検出

オンボーディング中にユーザー本人がその場にいることを確認する生体認証を設定します。顔認識とライブネス判定で不正を防ぎます。

### 設定する内容

-   **ライブネスステップの要否** - 生体認証を必須、任意、省略のいずれにするか
-   **試行回数の上限** - ライブネス検証の最大試行回数（1～5）
-   **ライブネススコア** - 本人が実在することを確認する最低スコア（0.52 - 0.90）
-   **比較スコア** - 顔と書類の写真を一致とみなす最低スコア（`0.65`～`0.95`、デフォルト `0.85`）。印刷された顔写真（摩耗したコロンビアの cédula や他国の類似書類）は、ライブのセルフィーとの比較でスコアが低くなりがちです。`0.65` は、誤受入リスクの増加を許容する場合のホスト版の下限です。
-   **検索モード** - 速度と精度のバランス（FAST または ACCURATE）

### Example: Configure Liveness Detection

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        liveness: "mandatory"
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::tip ライブネススコア

-   **minScore（0.65 推奨）** - 低いスコアは低品質のカメラでも使えますが、誤検知が増える可能性があります
-   **searchMinScore（0.80 推奨）** - 高いスコアは顔と書類の照合精度を高めますが、より良い画質が必要です

まず推奨値から始め、セキュリティ要件とユーザーの声に応じて調整してください。
:::

### 検索モード

-   **FAST** - 速度重視で、ほとんどの用途に適しています
-   **ACCURATE** - 低速ですが高精度で、高セキュリティ用途に推奨

---

## ステップ 5: 連携

KYC プロジェクトを外部システムに接続し、リアルタイム通知用の Webhook とオンボーディング後のリダイレクトを設定します。

### 設定する内容

-   **リダイレクト URL** - オンボーディング完了後の遷移先（必須）
-   **Webhook** - オンボーディングイベントをリアルタイムで受け取るエンドポイント
-   **ブラックリスト連携** - 外部データベースに接続して登録を防止
-   **API 連携** - データ検証のために顧客データベースと接続

### Example: Configure Integrations

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: "64b2c3d4e5f678901234567",
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info ブラックリストの連携
ブラックリスト機能では外部データベースを接続できます。そこに登録されているユーザーはオンボーディングを完了できません。`source` を "API" または "CSV" に設定し、接続情報を構成してください。
:::

### 連携元

-   **NONE** - 外部連携なし
-   **API** - RESTful API エンドポイントに接続
-   **CSV** - CSV ファイルをアップロード（近日対応）

### 連携の戦略

-   **none** - すべてのユーザーの登録を許可
-   **blacklist** - 外部データベースに登録されているユーザーの登録を防止

---

## ステップ 6: ユーザーインターフェースのカスタマイズ

ブランドに合わせてオンボーディングフローの見た目をカスタマイズします。任意のステップですが、統一感のある体験のために推奨します。

### 設定する内容

-   **ロゴ** - 会社のロゴ（上部に表示）
-   **背景色** - メインの背景色
-   **ボタンの色** - 主要ボタンの色
-   **ボタンの文字色** - ボタンに表示する文字の色
-   **タイトルの色** - 見出しとタイトルの色
-   **文字色** - 本文の色
-   **画像** - 背景または装飾用の画像
-   **画像の背景色** - 画像エリアの背景色

### Example: Configure Branding

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: "https://example.com/background.jpg"
    }
  }}
/>

:::tip 配色ガイドライン

-   アクセシビリティのため、文字と背景のコントラストを高くする
-   配色をデスクトップとモバイルの両方で確認する
-   ボタンの色が背景から目立つようにする
-   色を選ぶ際はブランドガイドラインを考慮する
    :::

---

## プロジェクトの完全な例

1 回のリクエストで設定済みの KYC プロジェクトを作成する完全な例です。

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["United States", "Canada"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    target: "personal",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: ""
    },
    projectFlow: {
      target: "personal",
      type: "onboarding",
      status: "draft",
      version: 3,
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      },
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: null,
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

---

## プロジェクトのライフサイクル管理

### プロジェクトの有効化

すべてのステップを設定したら、プロジェクトのステータスを変更して公開します。

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    status: "active",
    projectFlow: {
      status: "active"
    }
  }}
/>

### プロジェクトのステータス値

-   **draft** - 設定中で、エンドユーザーはアクセス不可
-   **active** - 公開中で、ユーザー登録を受付中
-   **paused** - 一時停止中で、新規登録は受け付けない

:::warning 有効化の前に
ステータスを "active" にする前に、必須ステップがすべて正しく設定・テストされていることを確認してください。不足や設定ミスがあると、ユーザーはオンボーディングを完了できません。
:::

---

## 連携パターン

### 段階的な設定

SmartEnroll の画面と同じ流れで、段階的にプロジェクトを作成します。

1. 基本情報でプロジェクトを**作成**
2. 登録フォームのフィールドを**設定**
3. 書類検証を**設定**
4. ライブネス検出を**有効化**
5. 連携と Webhook を**接続**
6. ブランディングと外観を**カスタマイズ**
7. プロジェクトを**有効化**

この方法では、各ステップでエラー処理と検証がしやすくなります。

### 1 回のリクエストで設定

設定内容がすべて揃っている場合は、1 回の API 呼び出しでプロジェクトを作成できます。次の用途に最適です。

-   プロジェクトの自動作成
-   テンプレートベースのデプロイ
-   他システムからの移行

:::tip ベストプラクティス
手動または画面から作成する場合は段階的な方法を、自動化やテンプレートには 1 回のリクエストで行う方法を使ってください。
:::

---

## サポート

技術サポートおよび API ドキュメントに関するお問い合わせ:

-   **ドキュメント**: [開発者ポータル](https://docs.verifik.co)をご覧ください
-   **サポート**: サポートチームにお問い合わせください
-   **ステータス**: [API ステータスページ](https://ai.verifik.co/smart-monitor/status-check)をご確認ください

:::tip ヘルプ
サポートへのお問い合わせの際は、プロジェクト ID、API エンドポイント、リクエストとレスポンスの詳細を添えていただくと対応が早くなります。
:::

:::warning 重要
本番環境に展開する前に、必ず開発環境で十分にテストしてください。
:::
