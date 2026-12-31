---
id: smartenroll
title: "SmartEnroll"
description: "安全でスムーズなユーザーオンボーディングを実現するノーコードソリューション"
slug: /smartenroll
---

import { Mail, Phone, ScanFace, FileText, Database, Palette } from 'lucide-react';

# SmartEnroll

**SmartEnroll** は、安全でスムーズなユーザーオンボーディングを実現するノーコードソリューションです。メール・電話・生体認証、書類検証、AML スクリーニング、書類の改ざんチェックなどを、複雑な UI を開発することなく、自社ブランドの 1 つのフローにまとめられます。

:::tip ホスト型とセルフホスト型の比較
このガイドでは、[Smart-Agent](https://ai.verifik.co/smart-enroll/projects) で**ホスト型 SmartEnroll フロー**を設定します。バックエンドの完全な制御や独自のフロントエンド UI が必要な場合は、[SmartEnroll API コンパニオン](/verifik-ja/smartenroll/smartenroll-api-companion)と [SmartEnroll セルフホスト](/verifik-ja/smart-enroll-self-hosted)をご覧ください。
:::

## 概要

SmartEnroll は、最高水準のセキュリティを保ちながらユーザーのオンボーディングを効率化する包括的な KYC（Know Your Customer）ソリューションです。ステップ 2 の**書類ライブネス**や、ゼロ知識の生体クレデンシャル <strong>HumanID（HumanAuthn）</strong>を含む検証ツール一式を備え、ダッシュボード、REST API、[Verifik MCP](/verifik-ja/ai/mcp) からカスタマイズできます。

:::info HumanID（HumanAuthn）が SmartEnroll に統合されました
**HumanAuthn** は SmartEnroll の ProjectFlows に直接組み込まれました（`projectFlow.humanAuthn`、`projectFlow.liveness.kycType`、`projectFlow.storage.provider: "ipfs" | "cloud" | "none"`）。有効にすると、SmartEnroll フローの完了時に、プライバシーを保護する **HumanID** クレデンシャルが自動発行されます（`AppRegistration.zelfKey` に紐付き、`onboarding_app_registration_completed` で通知）。別の製品フローは不要です。
:::

:::tip ステップ 2 の自動書類ライブネス
`projectFlow.documents.documentLiveness` を有効にすると、書類の撮影時に 4 つのパイプラインによる提示型攻撃検知（画面の再撮影、印刷コピー、顔写真の差し替え、デジタル加工）が自動実行されます。不合格の場合は `onboarding_document_liveness_failed` を送信してから HTTP `409 document_liveness_failed` を返し、合格の場合は `documentLiveness` の分析概要を `DocumentValidation` 記録に付加します。
:::

## 主な機能

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Mail size={20} style={{display: 'inline', marginRight: '8px'}} />Email Verification</h3>
      </div>
      <div className="card__body">
        <p>Validate email addresses with OTP verification to ensure authentic user registration.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Phone size={20} style={{display: 'inline', marginRight: '8px'}} />Phone Verification</h3>
      </div>
      <div className="card__body">
        <p>Verify phone numbers via SMS and WhatsApp for secure user authentication.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><ScanFace size={20} style={{display: 'inline', marginRight: '8px'}} />Biometric Verification</h3>
      </div>
      <div className="card__body">
        <p>Advanced facial recognition and liveness detection for secure identity verification.</p>
      </div>
    </div>
  </div>
</div>

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Scanning &amp; Liveness</h3>
      </div>
      <div className="card__body">
        <p>Scan government-issued documents and detect screen replays, printed copies, portrait swaps, and digital edits with <a href="/verifik-ja/resources/document-liveness">Document Liveness</a>.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px'}} />Database Screening</h3>
      </div>
      <div className="card__body">
        <p>Comprehensive background checks against government databases and blacklists.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable interface to match your brand identity and requirements.</p>
      </div>
    </div>
  </div>
</div>

---

## 設定ガイド

次の 7 つのステップで SmartEnroll プロジェクトを設定します。

### 1. 基本設定

<img src="/img/smartenroll/smart-enroll-basic-setup.png" alt="基本設定" />

#### プロジェクト情報

このセクションでは、プロジェクトの基本設定を行います。各項目の役割は次のとおりです。

-   **プロジェクト名**: 必須項目です。Verifik 全体でこのプロジェクトを示す名前として使われます。
-   **許可する国**: KYC プロセスの対象国を指定します。特定の国を選ぶか、すべての国からの登録を許可する **All**（全世界）を選択できます。この許可リストは書類の受付設定（書類ステップで設定）とは別です。
-   **メール**: プロジェクトに紐付くメールアドレスです。関連するすべての連絡先となります。
-   **プライバシーポリシー（URL）**: プライバシーポリシーへのリンクを入力する必須項目です。国内外のデータ保護法への準拠に必要です。
-   **利用規約（URL）**: 利用規約の URL を入力します。KYC プロセス中にエンドユーザーに表示されます。

#### データ保護責任者（DPO）の連絡先:

-   **責任者名**: プロジェクトの法定代理人、または指定されたデータ保護責任者の氏名。
-   **メール**: データ保護とコンプライアンスの担当者のメールアドレス。
-   **住所**: 主たる住所（任意）。
-   **国、都市、郵便番号**: データ保護責任者の所在地。規制上必要な場合があります。

:::tip 重要な注意点
この段階で、次のステップに進む前に法的事項と基本設定をすべて整えます。
:::

---

### 2. 登録フォーム

<img src="/img/smartenroll/smart-enroll-signup.png" alt="登録フォームの設定" />

このステップでは、サインアップ時にエンドユーザーから収集する項目を設定します。

-   **氏名**: 入力方法を次から選べます。
    -   名と姓をまとめて入力（1 つの欄）。
    -   名と姓を分けて入力（2 つの欄）。
-   **メール**: 「Validate」または「Don't validate」で、メールアドレスを検証するかを選べます。
-   **電話番号**: 確認方法を選びます。
    -   WhatsApp
    -   SMS
    -   両方（WhatsApp と SMS）
    -   検証しない（電話番号の確認を省略）。
-   **利用規約の表示**: サインアップ時に利用規約を表示するかを切り替えます。
-   **プライバシーポリシーの表示**: 利用規約と同様に、サインアップ時に表示します。
-   **役割と会社**: 任意の追加項目です。業務の必要に応じて有効・無効を切り替えます。

:::tip 重要な注意点
このステップでは、データ収集を柔軟に設定しながら、必要な法的文書（利用規約とプライバシーポリシー）をユーザーに提示できます。
:::

---

### 3. 書類スキャン

<img src="/img/smartenroll/smart-enroll-documents.png" alt="書類スキャンの設定" />

このステップでは、本人確認のための書類検証を設定します。

-   **有効な書類**: さまざまな政府発行書類のスキャンと検証に対応しています。KYC で受け付ける書類を選択してください。主な選択肢:
    -   政府発行の本人確認書類
    -   パスポート
    -   運転免許証
-   **試行回数の上限**: ロックされるまでに許容するスキャンの失敗回数を 3～10 回で設定します。不正の抑制とリソースの有効利用に重要です。

<img src="/img/smartenroll/smart-enroll-documents-verification-methods.png" alt="書類の検証方法" />

-   **本人確認書類の検証方法**:
    -   **オプション 1**: 本人確認書類のデジタルコピーをアップロード。
    -   **オプション 2**: デバイスのカメラで現物をスキャンし、リアルタイムで検証。
-   **データベーススクリーニング**: 政府データベースに対する追加チェックを実施できます。次の項目を追加できます。
    -   **政府情報源による検証**: 抽出した情報を公的記録と照合し、書類の真正性を確認します。
    -   **犯罪歴チェック**: データベースを照会し、犯罪歴の有無を確認します。

:::tip 重要な注意点
このステップでは、外部チェックによる追加のセキュリティを備えた書類の認証方法を設定します。
:::

:::info 許可する国と書類の国の違い
**許可する国**（Basic setup）は、誰が登録できるかを決めます。**書類の国**（このステップ）は、受け付ける国と書類カテゴリを決めます。すべての国の書類設定を自動作成する一括スイッチはありません。国ブロックを 1 つずつ追加し、カタログにテンプレートがあるカテゴリだけを有効にしてください。
:::

:::warning カタログの空表示はカテゴリ単位
“「No documents found for this country in the catalog」は、国全体ではなく**特定のカテゴリ**（Government ID、License、Passport）についての表示です。たとえば**米国**では、Government ID のテンプレートがなくても、**License** に多くの**州の運転免許証**がある場合があります。空のカテゴリは無効のままにし、テンプレートがある License（または Passport）を有効にしてください。国の行が不完全、または国が未選択の場合は、国を選んで有効なカテゴリを 1 つ以上残すまで保存できません。
:::

---

### 4. 生体情報の登録

<img src="/img/smartenroll/smart-enroll-liveness.png" alt="生体情報登録の設定" />

**生体登録:** オンボーディング中に本人がその場にいることを顔で確認する、フローの生体認証部分です。

-   **試行回数の上限**: ブロックされるまでにライブネス判定に失敗できる回数を 3～10 回で指定します。
-   **ライブネススコア:** ライブネス判定のしきい値を設定します。入力が静止画や動画ではなく本人のものかを、どの程度厳しく確認するかを決めます。デフォルトの推奨値は 50% で、ほとんどのデバイスで最適に機能します。
-   **比較スコア:** エンドユーザーの顔と書類の比較（1:1）の精度を設定します。高いほど安全性と一致基準が厳しくなります。ホスト版のデフォルトかつ推奨値は **85%（`0.85`）** です。ホスト型 SmartEnroll では **`0.65`～`0.95`**、直接呼び出す顔認識 API では **`0.67`～`0.95`** を指定できます。印刷された顔写真は、色あせ、傷、低解像度のことがよくあります。コロンビアの cédula には特に状態の悪いものがあり、他国でも同じ問題が起こりえます。ライブのセルフィーと印刷写真の比較は、ライブ同士よりスコアが低くなります。**65%（`0.65`）** に近づけると、書類写真の状態が悪い正規ユーザーの誤拒否は減りますが、誤受入のリスクが高まります。実際のユーザーが失敗していない限り、`0.85` を維持してください。

:::warning セキュリティに関するお知らせ
スコアを高くすると安全性は上がりますが、誤拒否が増える場合があります。実際のユーザーでテストし、最適なバランスを見つけてください。顔比較 API ではサーバー側の `cropFace` に対応していないため、顔中心の画像を送るか、クライアント側で切り抜いてください。
:::

登録後にスコアをプログラムで取得する方法（populate、Webhook、しきい値）は、[SmartEnroll API コンパニオン](/verifik-ja/smartenroll/smartenroll-api-companion)をご覧ください。

---

### 5. データベースの接続

このステップでは、KYC プロセスを外部データベースやブラックリストなどの CSV ファイルと連携します。データの規模、種類、更新頻度に応じて柔軟に選べます。

#### ブラックリストの管理: CSV のアップロードまたは API 接続

##### 1. ブラックリストのアップロード（CSV）

<img src="/img/smartenroll/csv-blacklist.png" alt="CSV ブラックリストのアップロード" />

-   **CSV が適している場合**:

    -   **固定的または小規模なリスト**: あまり変更のない小さなブラックリストに最適です。既知の不正者やブロック対象の団体など、数百件程度のリストが該当します。
    -   **データベースがない、またはシンプルなシステム**: 動的なデータベースがない場合や、連携の複雑さを避けたい場合、CSV は手軽な代替手段です。小規模事業者や技術リソースが限られた組織に便利です。
    -   **オフラインでの管理**: インターネット接続が限られる環境や、Excel などで手動管理している場合、常時接続なしで CSV により定期更新できます。

-   **仕組み**:

    -   **1 回の読み込みで最大 500 件**の CSV ファイルをアップロードできます。各項目は、システムの利用をブロックしたい個人または団体を表します。
    -   アップロード後、プラットフォームはこのリストに載っている人の**アクセスを制限**し、KYC を完了できないようにします。

-   **主なメリット**:
    -   **シンプル**: API の設定や常時更新されるデータベースは不要です。必要に応じて CSV を管理・アップロードできます。
    -   **メンテナンスが少ない**: ブラックリストの変更が少ない組織に適しています。
    -   **低コスト**: データベースを動的に管理するための追加インフラやサービスは不要です。

##### 2. API 接続: ブラックリストの動的管理

<img src="/img/smartenroll/api-blacklist.png" alt="API によるブラックリスト接続" />

-   **API が適している場合**:

    -   **頻繁に更新される動的なリスト**: 常に変化する、またはリアルタイム更新が必要な大規模リストに最適です。大量の顧客データを扱う組織や、外部システムと自動同期したい組織が該当します。
    -   **集中管理されたデータベース**: すでに集中データベースがある場合や、リアルタイム検証のためにシステムを接続したい場合、KYC 中にデータを即時に取得・適用できます。
    -   **複数の情報源**: 複数の外部データベースからリストをまとめる必要がある場合、API でスムーズに統合できます。

-   **仕組み**:

    -   システムがブラックリストを動的に取得するための **API エンドポイント**を指定します。
    -   ユーザーがサインアップや KYC を行うたびに、システムが API に照会し、リストに載っているか確認します。
    -   リストの変更（追加・削除）は、手作業なしで直ちに KYC プロセスに反映されます。

-   **主なメリット**:
    -   **リアルタイム更新**: 変更や新しい項目がすぐに反映され、リストは常に最新です。
    -   **効率性**: 大規模または頻繁に変わるリストの管理で、手作業とミスを減らせます。
    -   **拡張性**: 事業の成長に合わせてより大きなデータに対応し、他システムとも連携できるため、複雑な環境に最適です。

#### 連携

<img src="/img/smartenroll/smart-enroll-integrations.png" alt="プロジェクトの接続設定" />

**Webhook 連携:**

-   新しい項目の追加時や、リストに載っている人がアクセスを試みたときに通知を受け取る **Webhook** も設定できます。リアルタイムのアラートと監視を強化できます。

**リダイレクト URL:**

-   KYC の完了後、ユーザーは設定した URL に移動します。ダッシュボード、次の操作、お礼のページなど、フローに合わせて変更できます。

---

### 6. スタイルのカスタマイズ

<img src="/img/smartenroll/smart-enroll-user-interface.png" alt="スタイルのカスタマイズ" />

このセクションでは、KYC フローの見た目をすべてカスタマイズできます。

-   **ロゴ**: 会社のロゴをアップロードします。KYC プロセス全体で表示されます。
-   **画像**: より個性のある体験にするため、追加の画像をアップロードできます。
-   **色**: ブランドに合わせた配色を選べます。変更できる項目:
    -   タイトルの色
    -   テキストの色
    -   ボタンの色
    -   背景色
    -   右側の背景色（特定の UI 部品用）。
-   **検証画面のデザイン**: ページのデザインを選びます。最新の **Pass** では、ボタンの色から他の色が自動で決まります。[画面を見る](/verifik-ja/smartenroll/new-screens)。

:::tip 重要な注意点
カスタマイズにより、Verifik クライアントアプリをブランドガイドラインに合わせられます。
:::

---

### 7. スタッフの招待

<img src="/img/smartenroll/smart-enroll-invite-members.png" alt="スタッフの招待" />

-   **プロジェクトメンバー**: チームメンバーを招待して共同作業できます。各メンバーに "editor" などの役割を割り当て、プロジェクト内の権限を設定します。
-   **メンバーの招待**: ワークスペース内のメンバーを検索してプロジェクトに招待できます。

:::tip 重要な注意点
チームの共同作業と役割管理により、プロジェクトの効率を高めます。
:::

---

## 言語とメール

### 登録者向け画面の言語

**Basic setup** で、プロジェクトの **Default language**（例: スペイン語）を設定します。まだ言語を選んでいない新しい登録者には、SmartEnroll / SmartAccess がその言語で開きます。**言語セレクター**でいつでも切り替えられ、選択はブラウザーに保存されます。

Priority: saved browser preference → project default language → browser locale → English.

### OTP / Verifik メールの言語

メールテンプレートエディターで **Español**（または他の言語）を選ぶと、**その言語の文面をカスタマイズ**できます。それだけですべてのメールがスペイン語になるわけでは**ありません**。

本番の OTP メールでは次の言語が使われます。

1. 登録者のセッションまたは API リクエストの `language`（SDK が画面の有効言語を送信）、または
2. `language` が省略された場合はプロジェクトの **Default language**、または
3. 最後の手段として `en`。

決定された言語が `es` の場合、システム標準のスペイン語文面が使われます。Español タブでのカスタマイズは任意です。**Send Test** でプレビューできますが、それだけで本番の送信言語は変わりません。

:::note クライアントアカウントの言語
Verifik 管理画面でクライアントアカウントの言語を変更しても、SmartEnroll の OTP メールの言語には影響**しません**。
:::

---

## 未完了の登録を再開する

ユーザーがホスト型 SmartEnroll を始めて途中で離れた場合は、App Registration の `_id` を保存しておき、後で `POST /v2/app-registrations/{id}/resend-link` を呼び出して `data.link` に遷移させます。期限切れの作成トークンを再利用したり、同じメールでフォームを再送信したりしないでください。**already registered** と表示されます。

詳細ガイド: [未完了の登録を再開する](/verifik-ja/smartenroll/resume)。API: [App Registration リンクの再送](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)。

---

## ベストプラクティス

### セキュリティに関する推奨事項

1. **適切な試行回数の設定**: セキュリティ要件とユーザー体験に応じて上限を決める。
2. **推奨スコアの使用**: 推奨値から始め、テスト結果に応じて調整する。
3. **ブラックリストの定期更新**: 効果を保つため、最新の状態を維持する。
4. **Webhook アラートの監視**: セキュリティイベントに素早く対応できるよう監視を整える。

### ユーザー体験のヒント

1. **明確な説明**: 受け付け可能な書類をユーザーにわかりやすく伝える。
2. **モバイル最適化**: 多くのユーザーがスマートフォンで登録するため、モバイルでの動作を確認する。
3. **ブランドの一貫性**: カスタマイズ機能で、全体を通してブランドを統一する。
4. **十分なテスト**: 公開前に、さまざまなシナリオで全体をテストする。

### コンプライアンス上の考慮事項

1. **データ保護**: プライバシーポリシーと利用規約が十分で、現地の規制に準拠していることを確認する。
2. **文書化**: 監査のため、KYC の設定記録を残す。
3. **定期的な見直し**: コンプライアンス維持のため、KYC プロセスを定期的に見直して更新する。

---

## サポート

技術サポートや実装の支援については、サポートチームにお問い合わせいただくか、開発者ポータルをご覧ください。

:::tip ヒント
まず基本設定から始め、慣れてきたら検証ステップを少しずつ追加してください。
:::

:::warning 重要
本番環境に展開する前に、必ずサンドボックス環境で KYC フローを十分にテストしてください。
:::
