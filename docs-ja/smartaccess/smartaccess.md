---
id: smartaccess
title: SmartAccess
description: プラットフォームへのアクセスを安全かつ効率的に管理するノーコード認証ソリューション
slug: /smartaccess
---

# SmartAccess

**SmartAccess** は、安全でシームレスなパスワードレスログインをユーザーに提供するために設計されたノーコード（No-Code）認証ソリューションです。メール認証、電話番号認証、生体認証など多様な認証方式を提供でき、複雑なコーディングやインフラ構築なしに、使いやすくセキュアな認証体験をプラットフォームへ統合できます。

<img src="/img/smartaccess/smartaccess-overview.png" alt="SmartAccess 概要" />

## 主な機能

### 1. パスワードレス認証（Passwordless Authentication）

SmartAccess はセキュリティとユーザー体験を両立するため、複数のパスワードレス認証方式に対応しています。

* **メール認証:** メールアドレスが入力されると、ワンタイムパスワード（OTP）をメールで送信し、エンドユーザーを認証します。
* **電話番号認証:** 電話番号が入力されると、SMS または WhatsApp 経由でワンタイムパスワード（OTP）を送信し、エンドユーザーを認証します。
* **FIDO2 / WebAuthn パスキー:** ハードウェアベースの Face ID、Touch ID、Windows Hello、およびセキュリティキーによる認証（`acr: "aal2"`）に対応しています。
* **リアルマジックリンク（Real Magic Links）:** オプションの同一ブラウザ Cookie バインディングと設定可能な有効期限（TTL）を備えた、使い捨ての暗号化メールサインインリンクです。
* **RFC 6238 TOTP 認証アプリ MFA:** オプションまたは必須の認証アプリ第2要素（Google Authenticator、1Password、Authy）に加え、使い捨てリカバリーコード 10 個と運用者による MFA リセット機能を備えています。
* **生体認証:** 顔認識（FR）とライブネス検知（LD）を組み合わせることで、ユーザーは安全に本人確認と実在証明（Proof of Humanity）を行えます。

### 標準ベースの認証エンジンと開発者ガイド

SmartAccess には、すぐに使える標準準拠のアイデンティティ基盤とモジュラー SDK が標準搭載されています。

* **[SmartAccess SDK (`@verifik/access*`)](/verifik-ja/access/sdks):** [Core JS/TS (`/access/sdks/core`)](/verifik-ja/access/sdks/core)、[React (`/access/sdks/react`)](/verifik-ja/access/sdks/react)、[Next.js (`/access/sdks/nextjs`)](/verifik-ja/access/sdks/nextjs)、[Angular (`/access/sdks/angular`)](/verifik-ja/access/sdks/angular) 向けの公式パッケージです。
* **[コンソール設定ウィザード & プレイグラウンド](/verifik-ja/access/console-setup-and-playground):** 任意の DPO 入力、ワンクリック `/smart-access-callback` テスト、Step-Up プレイグラウンド、拡張ログイン履歴インスペクタにより 30 秒以内で導入できます。
* **[OAuth 2.0 / OIDC プロバイダー & ES256 JWKS](/verifik-ja/access/oidc-and-jwks):** 標準ディスカバリ（`/.well-known/openid-configuration`）、ローテーション対応 ES256 鍵（`/.well-known/jwks.json`）、Authorization Code + PKCE（`S256`）、自動再利用検知付きリフレッシュトークンローテーションを提供します。
* **[パスキー、マジックリンク & TOTP MFA](/verifik-ja/access/passkeys-magic-links-mfa):** WebAuthn パスキー、マジックリンク、AAL2 TOTP MFA 強制適用のためのエンドツーエンド API です。
* **[ホステッドセキュリティポータル & セルフサービス API](/verifik-ja/access/security-portal):** エンドユーザーが自身でセッション、パスキー、TOTP MFA を管理できる `/account/security` ポータルです。
* **[GA Step-Up 認証 API](/verifik-ja/access/step-up-authentication)** & **[Step-Up 検証方式](/verifik-ja/access/step-up-methods):** 5つの検証要素（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）に対応したアクションバインド AAL2 チャレンジです。
* **[統合認証ユーザー、セッション & 署名付き Webhook](/verifik-ja/access/users-sessions-webhooks):** ブロック/解除や GDPR 消去を備えたプロジェクト別ユーザーディレクトリ、設定可能なセッションポリシー、HMAC-SHA256 署名付き `auth.*` Webhook を提供します。

### 2. 柔軟な設定

SmartAccess では、ビジネス要件に合わせて認証プロセスを細かくカスタマイズできます。生体認証の最小ライブネススコアと検索スコアを設定したり、高速検索と高精度検索を選択したり、よりスムーズなログイン体験のためにエンドユーザーへ **生体認証** の登録を促したりできます。

### 3. データベース連携

既存の顧客データベースと SmartAccess の連携は簡単です。API 経由でデータベースを接続するか、CSV ファイルを使用して顧客データを一括アップロードできます。また、API 接続が正しく構成されているかを確認するためのテスト機能も用意されています。

### 4. ブランドカスタマイズ

SmartAccess には、ブランド要件に合わせて外観を整えるための豊富なカスタマイズ機能が用意されています。

* **ロゴと画像のアップロード:** 企業のロゴや関連画像をアップロードしてプロジェクトをパーソナライズできます。
* **カラーカスタマイズ:** ブランドアイデンティティに合わせて認証画面の配色を調整できます。

### 5. チーム管理

SmartAccess には直感的なチーム管理機能があり、プロジェクト所有者がプラットフォーム内でチームメンバーを招待し、ロールを割り当てることができます。これにより、適切な担当者が適切な権限レベルで認証プロセスを管理・監視できます。

### 6. リアルタイムプレビュー

設定を公開する前に、エンドユーザーに認証画面がどのように表示されるかをプレビューでき、すべての構成とカスタマイズが期待通りであることを確認できます。

## はじめに

### 1. 基本構成（Basic Configuration）

<img src="/img/smartaccess/basic-configuration.png" alt="基本構成" />

**基本構成** ステップでは、SmartAccess プロジェクトの土台を構築します。認証プロセスの管理方法やユーザー体験を決定する重要なプロジェクト情報を入力します。

* **プロジェクト名（Project Name）:** 識別しやすい一意の名前を付けます。SmartAccess で複数プロジェクトを運用する場合にも管理が容易になります。
* **許可された国（Allowed Countries）:** プロジェクトでサポートする国を指定します。ユーザーが所在する地域の規制や基準に合わせて認証サービスを最適化でき、グローバルに展開する企業に特に有効です。
* **連絡先情報（任意）:** データ保護責任者（DPO）の氏名、メールアドレス、住所を入力する場合は、折りたたみ可能な **Compliance / DPO (Optional)** セクションを開きます。新規プロジェクトでは DPO 項目は任意であるため、Step 0 を 30 秒以内に完了し、コンプライアンス詳細は後から入力できます。
* **プライバシーポリシー & 利用規約 URL:** 既存のプライバシーポリシーや利用規約ページへのリンクを設定できます。データの取り扱いについてユーザーに明確に周知でき、法改正や社内ポリシーの変更に応じていつでも URL を更新できます。

この初期設定により、以降のステップがプロジェクトの要件および法規制に確実に準拠するようになります。

### 2. ログイン方式の構成（Configure Login Methods）

<img src="/img/smartaccess/login-methods.png" alt="ログイン方式の構成" />

**ログイン方式（Login Methods）** ステップでは、ユーザーがどのように認証を行うかを定義します。SmartAccess はビジネス要件に合わせて柔軟に調整できる多彩なオプションを備えています。

* **メール認証:** メール OTP 認証の有効化・無効化や、ブランドに合わせた言語別 OTP メールテンプレート（文面、配色、カスタム HTML）のカスタマイズが可能です。
* **電話番号認証:** SMS および WhatsApp による電話番号認証に対応しています。ユーザー層に応じて SMS、WhatsApp、または両方を選択でき、プロジェクト設定により WhatsApp から SMS への自動フォールバックにも対応します。
* **ゼロ知識 HumanID / HumanAuthn:** 統合ログイン方式グリッド（`loginSettings.allowDirectHumanIdInput`）から **HumanAuthn (Zero-Knowledge HumanID)** を直接有効化するか、HumanAuthn プロジェクトをリンクすることで、中央に生体テンプレートを保存せずに 1:1 の暗号化顔検証でユーザーを認証できます（`cloud`、`ipfs`、またはゼロストレージ `none` の QR/証明モードに対応）。
* **生体認証 Step-Up:** `requireBiometricStepUp` を有効にすると、メールまたは電話 OTP の完了後、フルセッションを発行する前にライブ顔ライブネス検証を必須化できます。
* **リンクされた SmartEnroll KYC/KYB プロジェクト:** リンクされたプロジェクト全体で完了済みの SmartEnroll オンボーディングや法人確認（KYB）レコードと照合して本人性を確認できます。

#### 生体認証（Biometric Authentication）

<img src="/img/smartaccess/biometric-authentication.png" alt="生体認証" />

* **生体認証:** 顔認識によるログインを可能にし、動作基準を細かく制御できます。
  * **ライブネススコア（Liveness Score）:** ライブネス検知のしきい値を設定します。静止画や動画ではなく生身の人間からの入力であることをどの程度厳格に判定するかを制御します。
  * **検索スコア（Search Score）:** 顔認識の 1:N 検索における一致精度を設定します。スコアが高いほどセキュリティと一致基準が厳格になり、アクセス許可により高い類似度が求められます。最適なパフォーマンスのための推奨スコアは 85% です。

<img src="/img/smartaccess/biometric-scores.png" alt="生体認証スコア設定" />

さらに、生体情報を未登録のユーザーがプロジェクトへアクセスするたびに登録を促す **顔登録の推奨（Recommend Face Registration）** オプションを備えており、最も安全な認証方式への移行を自然に促進できます。

### 3. データベースとの接続（Connect to Your Database）

<img src="/img/smartaccess/connect-database.png" alt="データベースとの接続" />

**データベース接続（Connect Database）** ステップは、SmartAccess を既存のユーザーデータと統合するうえで重要な工程です。

* **API 連携:** API 経由で顧客データベースを SmartAccess に接続します。API URL を入力し、照会するデータ種別（例: メールアドレス、電話番号）を指定してください。内蔵のテスト機能により、さまざまなクエリをシミュレートして本番環境向けに正しく設定されているか検証できます。
* **CSV アップロード:** CSV ファイルによる顧客データの一括アップロードにも対応しています。レガシーシステムからの移行中や即時に利用できる API がない企業に最適で、アップロードすると即座にデータが処理され認証に利用可能になります。

<img src="/img/smartaccess/csv-template.png" alt="CSV テンプレートダウンロード" />

**テンプレートのダウンロード／アップロード:** テンプレートをダウンロードし、正しい形式に沿って CSV ファイルを入力・アップロードして最終調整を行います。

<img src="/img/smartaccess/csv-upload.png" alt="CSV アップロード手順" />

<img src="/img/smartaccess/csv-data.png" alt="CSV データ処理" />

* **Webhook 設定（Webhook Configuration）:** SmartAccess とバックエンド間のリアルタイム通信を処理する Webhook を設定します。ログイン成功や失敗試行など監視対象イベントを選択し、アラートシステムと連携して重要なセキュリティイベントへ即座に対応できます。

<img src="/img/smartaccess/webhook-configuration.png" alt="Webhook 設定" />

* **リダイレクト URL & ワンクリックテストコールバック:** 認証後にユーザーをアプリへ戻すリダイレクト URL（および OAuth Redirect URI）を設定します。即座にテストしたい場合は、**Use Verifik Test Callback** をクリックするだけで `${origin}/smart-access-callback`（例: `https://verifik.app/smart-access-callback`）をワンクリックで入力できます。

<img src="/img/smartaccess/redirect-url.png" alt="リダイレクト URL 設定" />

### 4. インターフェースのカスタマイズ（Customize the Interface）

**カスタマイズ（Customize）** ステップでは、SmartAccess プロジェクトの外観をブランドアイデンティティに合わせて細部まで調整できます。

* **ロゴのアップロード:** 企業のロゴをアップロードして認証画面をパーソナライズします。ロゴはすべてのユーザー向け画面に表示され、多様な画像形式に対応しています。

<img src="/img/smartaccess/logo-upload.png" alt="ロゴのアップロード" />

* **画像のカスタマイズ:** ロゴに加えて追加画像をアップロードし、認証ページの視認性や訴求力を高めることができます。

<img src="/img/smartaccess/image-customization.png" alt="画像のカスタマイズ" />

* **配色とビジュアルプリセット:** ロゴ、カバー画像、背景、ボタン、タイトル、本文の色をカスタム HEX コードで調整し、6 種類のホステッドビジュアルレイアウトプリセット（`a`–`f`）から選択できます。

<img src="/img/smartaccess/color-scheme.png" alt="配色のカスタマイズ" />

このステップにより、安全性と効率性だけでなく、ブランドの一貫性を保った美しい認証体験を実現できます。

### 5. チーム管理（Team Management）

**チーム管理（Team Management）** ステップでは、プロジェクトの各種設定へアクセス・操作できるメンバーを分かりやすく管理できます。

* **チームメンバーの招待:** メンバーを招待し、Admin、Viewer、Editor など業務に必要な権限のみを付与するロールを割り当てられます。
* **ロール管理:** きめ細かな権限制御が可能です。たとえば運用状況のみ監視するメンバーには閲覧権限を、構成や連携を管理する担当者には管理者権限を付与できます。
* **プロジェクト所有者:** メンバーの追加・削除や基本設定の変更など、最高権限を持つプロジェクト所有者を指定します。

<img src="/img/smartaccess/team-management.png" alt="チーム管理" />

### 6. 最終確認と公開（Finalize and Publish）

**最終確認と公開（Finalize and Publish）** ステップでは、すべての構成とカスタマイズをまとめて確認します。エンドユーザー視点でプロジェクトがどのように表示・動作するかを検証できる最終プレビュー機能を備えています。

* **プロジェクトプレビュー:** 公開前に、実際のエンドユーザーと同じ認証フローを一通り操作して最終調整を行えます。
* **公開（Publishing）:** 設定に問題がなければ **Publish** ボタンをクリックしてプロジェクトを公開します。SmartAccess が即座に構成を反映し、後から必要に応じて非公開に戻して再調整することも可能です。
