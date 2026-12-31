---
id: smartcheck
title: "SmartCheck"
description: "本人確認、企業、車両、運転者、身元調査、法務、医療、投票を含む Verifik の最新の検証カタログを、国ごとに検索してテストできます。"
slug: /smartcheck
---

import SmartCheckCatalog from '@site/src/components/SmartCheckCatalog';
import { Card } from '@site/src/components/Card';

# SmartCheck

**SmartCheck は Verifik の検証カタログです。** 公的なデータソースを検索し、必須の入力項目を確認し、Smart-Agent でエンドポイントを試して、同じサービスを REST、SmartBatch、SmartReports、MCP から利用できます。

<div className="docs-intro-highlight">
  <div>
    <strong>カタログを試す</strong>
    <span>SmartCheck API Playground を開き、エンドポイントを選んで、アカウントの認証情報でテストします。</span>
  </div>
  <a href="https://ai.verifik.co/postman" target="_blank" rel="noreferrer">SmartCheck を開く <span aria-hidden="true">→</span></a>
</div>

## ひとつのカタログ、4 つの使い方

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="探す"
      title="SmartCheck"
      description="SmartCheck API Playground で、個々の検証 API を検索、絞り込み、テスト、確認できます。"
      link="https://ai.verifik.co/postman"
      cta="SmartCheck を開く"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="自動化する"
      title="REST API"
      description="ホスト型フロー、文書化された 240 以上の国別エンドポイント、SmartBatch、管理 API をご覧ください。"
      link="/verifik-ja/api-reference/overview"
      cta="API リファレンスを見る"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="規模を広げる"
      title="SmartBatch"
      description="ファイルまたは API から検証を繰り返し実行し、依存する照会をつなぎ、非同期で処理します。"
      link="/verifik-ja/smart-batch"
      cta="SmartBatch を見る"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="エージェントを接続する"
      title="Verifik MCP"
      description="Claude、Cursor、VS Code などの MCP クライアントが、アカウントで使えるエンドポイントを安全に見つけられます。"
      link="/verifik-ja/ai/mcp"
      cta="MCP を接続する"
    />
  </div>
</div>

<SmartCheckCatalog />

## SmartCheck の対象範囲

- **本人確認:** 国民 ID、外国人居住者の書類、納税者番号、専門資格、医療従事者の登録。
- **企業:** 商業登記、納税者番号、倒産、制裁、実質的支配者に関する照会。
- **車両:** 登録、ナンバープレート、VIN、保険、車検、盗難車、運送の記録。
- **身元調査:** 犯罪歴、PEP の確認、制裁、監視リスト、警察、裁判所、コンプライアンスの情報源。
- **専門的な記録:** 法務、投票、医療、金融、運転者、証明書、通信に関する確認。

## カタログのエンドポイントの使い方

1. 国と検証の種類を選びます。
2. エンドポイントのガイドを開き、必要な書類の種類と入力項目を確認します。
3. [Smart-Agent の Settings → API Keys](https://ai.verifik.co/settings/api-key) でトークンを作成するか、既存のものを使います。
4. [SmartCheck API Playground](https://ai.verifik.co/postman) または [SmartCheck AI Chat](https://ai.verifik.co/chat) で検証を対話的に実行します。
5. バックエンドから文書化された REST ルートを使うか、MCP を接続してエージェントと一緒に探します。
6. 本番で使う前に、レスポンスの構造、エラー、料金の情報、情報源ごとの制限を確認します。

:::tip 常に最新のカタログ
対象範囲の表は、ドキュメントのビルド時にメインメニューから生成されます。新しい国別エンドポイントは自動的に表示されます。
:::
