---
id: intro
title: "ホーム | Verifik - 本人確認と KYC ソリューション"
description: "Verifik は、KYC/KYB、生体認証、顔認識、データベース照会を備えたノーコードの本人確認を提供します。API または用意された画面で、すばやく安全にユーザーを登録できます。"
keywords:
  - identity verification
  - KYC
  - KYB
  - biometric authentication
  - facial recognition
  - database screening
  - user onboarding
  - no-code verification
  - AML compliance
  - identity validation API
slug: /intro
---

import { Card } from '@site/src/components/Card';
import {
  ScanSearch,
  ShieldCheck,
  KeyRound,
  ScanLine,
  Layers3,
  FileChartColumn,
  Braces,
  Bot,
  FileCheck2,
  ScanFace,
} from 'lucide-react';

# Verifik へようこそ

Verifik は、本人、企業、車両、生体認証、身元調査、認証、レポートをひとつにまとめた検証プラットフォームです。ノーコードの Smart-Agent ポータルから始めることも、ホスト型の検証フローを組み込むことも、REST API を直接呼び出すことも、MCP で Verifik をコーディングエージェントに接続することもできます。

<div className="docs-intro-highlight">
  <div>
    <strong>連携を開発していますか?</strong>
    <span>API カタログから始めて、REST または MCP で最初のリクエストを完了しましょう。</span>
  </div>
  <a href="/verifik-ja/ai/mcp">AI / MCP で始める <span aria-hidden="true">→</span></a>
</div>

## 必要なものを選ぶ

設定済みの環境がほしい場合はガイド付きの製品を、自社製品に Verifik を組み込む場合は API と MCP をお使いください。

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="探す"
      icon={<ScanSearch />}
      title="SmartCheck"
      description="本人確認、KYB、車両、専門資格、身元調査を含む Verifik のカタログを検索できます。ソースをひとつずつ実行し、結果を確認し、API の入力を試せます。"
      link="/verifik-ja/smartcheck"
      cta="SmartCheck を見る"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="登録する"
      icon={<ShieldCheck />}
      title="SmartEnroll"
      description="書類の撮影、OCR、書類ライブネス、顔の生体認証、データベース検証、身元調査、審査フローを備えた、自社ブランドの KYC 登録を作成できます。"
      link="/verifik-ja/smartenroll"
      cta="SmartEnroll を見る"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="認証する"
      icon={<KeyRound />}
      title="SmartAccess"
      description="メールと電話の OTP、パスキー、マジックリンク、TOTP MFA、顔認証、OIDC、セッション、署名付き Webhook で、パスワードなしのログインを作成できます。"
      link="/verifik-ja/smartaccess"
      cta="SmartAccess を見る"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="抽出する"
      icon={<ScanLine />}
      title="SmartScan"
      description="OCR、プロンプトによるスキャン、エージェントワークフロー、バーコード対応、検証にすぐ使える構造化フィールドで、書類のデータを取得・抽出できます。"
      link="/verifik-ja/smart-scan"
      cta="SmartScan を見る"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="自動化する"
      icon={<Layers3 />}
      title="SmartBatch"
      description="ファイルまたは API から多数のカタログ照会を実行し、依存する検証ステップをつなぎ、非同期で処理し、行ごとの進捗と費用を確認できます。"
      link="/verifik-ja/smart-batch"
      cta="SmartBatch を見る"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="判断する"
      icon={<FileChartColumn />}
      title="SmartReports"
      description="複数ソースの検証結果を、再利用できるテンプレート、検証スコア、Webhook、メール送信、ヘッドレス API を備えたスコア付きの HTML/PDF レポートにまとめます。"
      link="/verifik-ja/smart-reports"
      cta="SmartReports を見る"
    />
  </div>
</div>

## 不正対策と生体認証の API

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="真正性を確認する"
      icon={<FileCheck2 />}
      title="書類ライブネス"
      description="画面の再撮影、印刷コピー、顔写真の差し替え、デジタル加工を 1 回の API 呼び出しで検出します。しきい値を設定でき、フォレンジックレポートも選べます。"
      link="/verifik-ja/resources/document-liveness"
      cta="書類ライブネスを見る"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="実在を確認する"
      icon={<ScanFace />}
      title="生体認証と顔ライブネス"
      description="iBeta レベル 2 のパッシブ顔ライブネス、1:1 の顔比較、1:N の顔検索、ゼロ知識の HumanAuthn 証明を利用できます。"
      link="/verifik-ja/biometrics"
      cta="生体認証 API を見る"
    />
  </div>
</div>

## 開発者向けツール

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="独自のフローを作る"
      icon={<Braces />}
      title="REST API リファレンス"
      description="ホスト型フロー、文書化された 240 以上の国別エンドポイント、SmartBatch と SmartReports のオーケストレーション、管理 API、AI 向けの連携プロンプトをご覧ください。"
      link="/verifik-ja/api-reference/overview"
      cta="API リファレンスを見る"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="エージェントと作る"
      icon={<Bot />}
      title="MCP と AI エージェント"
      description="Claude、Cursor、VS Code などの MCP クライアントに、アカウント単位のライブカタログを提供します。クレジットを使う呼び出しの前に、スキーマを安全に確認できます。"
      link="/verifik-ja/ai/mcp"
      cta="Verifik MCP を接続する"
    />
  </div>
</div>

## 製品の組み合わせ方

1. [SmartCheck Playground](https://ai.verifik.co/postman) で本人、企業、車両、身元調査のソースを**見つけて試します** (キーの管理は [API Keys](https://ai.verifik.co/settings/api-key))。
2. [SmartEnroll](https://ai.verifik.co/smart-enroll/projects)、[SmartScan](https://ai.verifik.co/smart-enroll/smart-scan)、[SmartAccess](https://ai.verifik.co/smart-access/projects) で**ユーザーの手続きを受け付けます**。
3. [SmartBatch](https://ai.verifik.co/smart-reports/batch) で**繰り返しの検証を自動化します**。
4. [SmartReports Builder](https://ai.verifik.co/smart-reports/builder)、検証スコア、[SmartMonitor の Webhook](https://ai.verifik.co/smart-monitor/webhooks) で**結果を判断につなげます**。
5. REST、ホスト型フロー、SDK、MCP で**すべてを連携します**。

:::tip 始め方を選ぶ
個人や企業を登録する場合は [SmartEnroll](/verifik-ja/smartenroll) から、ユーザーのログインには [SmartAccess](/verifik-ja/smartaccess) から始めてください。プログラムで連携する場合は、[API リファレンスの概要](/verifik-ja/api-reference/overview)または [SmartCheck](/verifik-ja/smartcheck) から始めてください。
:::