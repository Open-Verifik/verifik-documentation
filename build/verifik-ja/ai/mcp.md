# AI と MCP

> Antigravity、Claude Code、Cursor、VS Code Copilot、Claude Desktop、Windsurf、Codex、ChatGPT、Zed を、OAuth 2.1 または Bearer MCP で Verifik の検証カタログ、SmartEnroll、SmartScan、書類ライブネス、Webhook、MCP Apps に接続します。
> Canonical docs: https://docs.verifik.co/verifik-ja/ai/mcp/

Verifik は、本番稼働中の検証プラットフォームを **Model Context Protocol（MCP）** で公開しています。本人確認、企業、交通・車両、身元調査、OCR 向けの**51 か国・240 以上の文書化された国別エンドポイント**に加え、SmartEnroll + HumanID、書類ライブネス、SmartScan、Webhook、SmartFleet、統合プラン、グローバルなネガティブ報道、Reports B2C、対話型 MCP Apps 向けの**40 以上の厳選ツールとプラットフォームツール**を利用できます。

MCP サーバーは、アカウントで有効な API を正確に検出し、**OAuth 2.1 ブラウザサインイン（PKCE + Dynamic Client Registration）** と **Bearer API トークン**の両方に対応します。ツールの引数はローカルで検証され、機密性と安全性のガードレールが自動的に適用されます。

> **TIP: 持ち運び可能な Agent Skills と生の Markdown ドキュメントも必要ですか？**
[Agent Skills ガイド](/verifik-ja/ai/skills)（`https://docs.verifik.co/skill.md`）を読むか、[`/llms.txt`](https://docs.verifik.co/llms.txt)、[`/llms-api.txt`](https://docs.verifik.co/llms-api.txt)、[`/openapi.json`](https://docs.verifik.co/openapi.json) を取得してください。どのドキュメントページにも、生の `.md` 版があります（例: [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)）。

## ワンクリックインストールと対話型設定ビルダー

ホスト型 Streamable HTTP（`https://mcp.verifik.co/mcp`）を **OAuth 2.1 ブラウザサインイン**または **Bearer トークン**で設定するか、ローカル stdio（`npx -y @verifik/mcp`）を設定します。設定をコピーする前、またはワンクリックセットアップを始める前に、**読み取り専用モード**を切り替えたり、国や `base_category` でツール一覧を絞り込んだりできます。

## クイックスタート連携プロンプト

このプロンプトを **Antigravity**、**Cursor**、**Claude Code**、**VS Code Copilot**、**Codex** のいずれかに貼り付けると、エージェントが Verifik の無料カタログ検索と人による承認のルールに自動的に従います。

---

## Authentication: OAuth 2.1 (PKCE + DCR) & Bearer Tokens

ホスト型 MCP エンドポイント（`https://mcp.verifik.co/mcp`）は、2 つの認証方式に対応しています。

### 1. OAuth 2.1 ブラウザサインイン（対話型クライアントに推奨）
最新の MCP クライアント（Antigravity、Claude Code、Cursor、VS Code、ChatGPT、Zed）は、**API トークンを手動で貼り付けることなく** `https://mcp.verifik.co/mcp` に直接接続できます。Verifik は、PKCE（`S256`）と Dynamic Client Registration（DCR）に対応した標準の OAuth 2.1 ディスカバリメタデータを公開しています。

- **保護リソースのメタデータ**: `GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **認可サーバーのメタデータ**: `GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **OAuth エンドポイント**: `/oauth/register`（DCR）、`/oauth/authorize`（PKCE によるブラウザでの同意）、`/oauth/token`（コード交換と更新）
- **スコープ**:
  - `mcp:read` — 読み取り専用アクセス（カタログ検索、アカウント状態、プロジェクト／スキャン／Webhook／プランの一覧。データを変更するツールはブロック）
  - `mcp:verify` — 検証と管理のフルアクセス（本番の KYC/KYB 照会、書類ライブネス、SmartEnroll／Webhook の管理）
  - `mcp:sandbox` — 対応している場合、実行をサンドボックス／非課金のテストモードに限定

### 2. Bearer API トークン（ヘッドレス、CI、ローカル stdio）
サーバー間エージェント、CI ジョブ、ローカル stdio（`npx -y @verifik/mcp`）の場合:
1. [Smart-Agent の API トークン](https://ai.verifik.co/settings/api-key)（**Settings → API Tokens**）を開き、トークンを作成します。
2. ホスト型 HTTP リクエストでは `Authorization: Bearer `（または `x-api-key: `）を渡し、ローカル stdio では `VERIFIK_API_TOKEN` を環境変数としてエクスポートします。
3. [請求とクレジット](https://ai.verifik.co/add-credits)でクレジットをチャージするか、[コストセンター](https://ai.verifik.co/settings/cost-centers)で支出の範囲を管理します。

> **WARNING: 有料の呼び出し前に人の承認を得る**
まず無料のアカウント確認とカタログ確認（`verifik_account_status`、`verifik_list_catalog`、`verifik_get_feature`）から始め、クレジットを消費する本番の検証を実行する前に、人による明示的な承認（`AWAITING_HUMAN`）を得てください。`VERIFIK_API_TOKEN` は決してコミットしたり出力したりしないでください。

---

## AI クライアントを接続する（9 種類）

#### Antigravity プラグイン

設定不要でセットアップするには、**Antigravity Marketplace** から公式の **Verifik** プラグインをインストールします。
- ワンクリックの **OAuth 2.1 ブラウザサインイン**に対応した、設定済みのホスト型 MCP（`https://mcp.verifik.co/mcp`）
- KYC/KYB、書類ライブネス、SDK 連携用の **Agent Skills** を内蔵
- 2 つの対話型 **Verifik MCP Apps**（`ui://verifik/workbench.html` と `ui://reports/vehicle-report.html`）をネイティブに表示

または、Antigravity の MCP 設定に手動で追加します。

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

コマンド 1 つで OAuth 2.1 ブラウザサインインにより接続します。

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

または、任意の国／カテゴリフィルターを付けて Bearer API トークンを渡します。

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

上の設定ビルダーで **Install in Cursor** をクリックするか、`~/.cursor/mcp.json`（または `.cursor/mcp.json`）に Verifik を追加します。

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

OAuth 2.1 の代わりに Bearer トークンを使うには、`"headers": { "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN" }` を含めるか、ローカル stdio（`"command": "npx"`、`"args": ["-y", "@verifik/mcp"]`）に切り替えます。

#### VS Code Copilot

上の **Install in VS Code** をクリックするか、`.vscode/mcp.json` を保存します（OAuth 2.1 はシークレットの入力なしですぐに使えます）。

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

代わりに Bearer トークンで認証するには、`verifikToken` 用の `"promptString"` 入力と `"headers": { "Authorization": "Bearer ${input:verifikToken}" }` を追加します。

#### Claude Desktop

**Settings → Connectors** で `https://mcp.verifik.co/mcp` を使ってリモート MCP（OAuth 2.1）で接続するか、`claude_desktop_config.json` でローカル stdio サーバーを設定します。

```json
{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "YOUR_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}
```

#### Windsurf

**Settings → Cascade → MCP Servers** を開き、`mcp_config.json` に Verifik を追加します。

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

`~/.codex/config.toml` に Verifik MCP を登録します。

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

または、stdio 経由でローカル実行します。

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "YOUR_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. ChatGPT の **Settings → Connectors / Apps**（Developer Mode）で **Create Connector** をクリックします。
2. Streamable HTTP の MCP サーバー URL を入力します。
   ```text
   https://mcp.verifik.co/mcp
   ```
3. **OAuth**（PKCE + DCR による自動ブラウザサインイン）を選択するか、`VERIFIK_API_TOKEN` で **Bearer** 認証を設定します。

#### Zed

Zed の `settings.json` の `context_servers` に Verifik を追加します。

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

または、`"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN" } }` を設定して stdio 経由でローカル実行します。

---

## 厳選ツールセットとプラットフォーム領域別ツールセット

`mcp.verifik.co/mcp` は、アカウントの **51 か国・240 以上の文書化された国別エンドポイント**を動的にプロキシするほか、厳選された専用ツールセットと分野別ツールセットを提供します。

| 領域 | 公開ツール | 主な内容 |
| --- | --- | --- |
| **アカウントとカタログの検索（無料）** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | 有効な統合サブスクリプションの階層、クレジット残高、サンドボックスモード、正確なスキーマ、最新のクレジット料金を確認 |
| **本人確認、企業、ネガティブ報道** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | ガイド付き KYC/KYB スクリーニング + 世界のネガティブ報道（`GET /v2/media/google-rss`、コロンビアは `GET /v2/co/media/adverse`） |
| **書類ライブネスとフォレンジック** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | 標準の `screenReplayCalibration`、パイプライン別キャリブレーション（`printedCopy`、`portraitSubstitution`、`digitalManipulation`）、品質フラグ、`documentValidationId` による SmartScan の再実行 |
| **SmartEnroll と HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | SmartEnroll フロー（`documents.documentLiveness`、`humanAuthn`、`liveness.kycType`、`storage.provider`、`onboardingSettings`）のプログラムによる完全な設定、`adminOverride`、登録リンクの再送 |
| **SmartScan の書類履歴** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | `status`、`documentType`、`hasDocumentLiveness`、`livenessStatus`（`live`/`spoof`/`none`）でスキャンを検索・絞り込み、KPI を確認し、手動レビューを処理 |
| **基本 Webhook と配信ログ** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | `/v2/webhooks`、イベントフィルター、署名付きの `POST /v2/webhooks/test`、無停止のシークレットローテーション、配信の再送を管理 |
| **統合プランと SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | 統合グローバルプラン（`SmartBasic`–`SmartEnterprise`）、適用中の割引、SmartFleet の資産／アラート／ルールを確認 |
| **Reports B2C** | モデル向けツール 15 個 + アプリ専用 UI ヘルパー 4 個 | B2C の車両／個人レポート商品の検索、注文の作成、ステータス確認、PDF エクスポート、対話型レポートの表示 |

### 対話型 MCP Apps

**MCP Apps UI** 仕様に対応する MCP ホスト（Antigravity や Claude Desktop など）は、Verifik のツールが返す対話型ビューを自動的に表示します。

- **Verifik Verification Workbench（`ui://verifik/workbench.html`）**: KYC/KYB 検証カード、書類ライブネスのフォレンジックパイプラインのスコア、アカウント状態を確認できる対話型パネルです。
- **Vehicle Report Viewer（`ui://reports/vehicle-report.html`）**: Reports B2C の照会向けの、充実した対話型車両レポートです（登録、保険、車検、罰金、共有可能な PDF エクスポート）。

---

## 安全な検索フロー

すべてのエージェントに、次の 6 ステップに従うよう指示してください。

1. **`verifik_account_status`**（無料）を呼び出し、プランの階層、クレジット残高、サンドボックスモードを確認します。
2. **`verifik_list_catalog`**（無料）を呼び出し、`country`、`baseCategory`、`code`、`smartCheckOnly` で絞り込みます。
3. 選択した機能コードで **`verifik_get_feature`**（無料）を呼び出します。
4. 正確な HTTP メソッド、入力の JSON Schema、クレジット料金を確認します。
5. クレジットを消費する最初のリクエストの前に、人による明示的な承認（`AWAITING_HUMAN`）を求めます。
6. 検証済みのツール呼び出しを実行し、元の書類やトークンをログに残さず、個人情報を安全に扱います。

## 安全フラグとリクエスト単位のスコープフィルター

**ホスト型 Streamable HTTP** と**ローカル stdio** のどちらでも、公開するツールの範囲を絞り込み、より速く正確にツールを選択できます。

| フィルター | ローカル stdio の環境変数 | ホスト型 HTTP のクエリ / ヘッダー | 有効な値 / 効果 |
| :--- | :--- | :--- | :--- |
| **読み取り専用モード** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | 変更を行うすべてのツール（`POST`、`PUT`、`PATCH`、`DELETE`）を無効化 |
| **国フィルター** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | カタログツールを選択した国に限定 |
| **カテゴリフィルター** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` or `x-verifik-base-category` | カタログの正確なカテゴリ名: `identity`、`business`、`transit`、`background_check`、`verification`、`OCR` |
| **機能の許可リスト** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` or `x-verifik-codes` | 明示的に承認された機能コードのみを公開 |
| **SmartCheck のみ** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` or `x-verifik-smartcheck-only: true` | カタログツールを SmartCheck 対応ソースに限定 |

- **破壊的操作の保護**: 破壊的なツール（`verifik_delete_webhook`、`verifik_rotate_webhook_secret`、`verifik_delete_document_liveness`、`face_recognition_persons_delete`）には、`confirm: true` とユーザーの明示的な承認が必要です。
- **出力の圧縮**: エージェントのコンテキストウィンドウを保護するため、大きすぎる base64 データやバイナリペイロードは自動的に圧縮されます。

---

## Verifik の MCP サーバー一覧

Verifik には 2 つの異なる MCP エンドポイントがあります。ワークフローに合ったものを選んでください。

| サーバー | エンドポイント | スコープ |
| :--- | :--- | :--- |
| **Verifik プラットフォームと公開カタログの MCP** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer。51 か国・240 以上の文書化された国別エンドポイント + SmartEnroll/HumanID、SmartScan、書類ライブネス、Webhook、SmartFleet、統合プラン、Reports B2C、MCP Apps |
| **SmartReports MCP** | `https://ai.verifik.co/mcp` | SmartReports と Smart-Agent のバッチ／PDF レポートのオーケストレーション専用（11 ツール） |

[SmartReports MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)は SmartReports のワークフローにのみ使用してください。一方のエンドポイントをもう一方の代わりに使わないでください。

## 次のステップ

- [Verifik Agent Skills のインストール（`skill.md` + 領域別モジュール型スキル）](/verifik-ja/ai/skills)
- [Smart-Agent で本番用 API トークンを作成する](https://ai.verifik.co/settings/api-key)
- [SmartCheck Playground でエンドポイントを対話的にテストする](https://ai.verifik.co/postman)
- [SmartReports の MCP ガイドを見る](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [OpenAPI 3.1.0 仕様を確認する](https://docs.verifik.co/openapi.json)
- [GitHub で `@verifik/mcp` を見る](https://github.com/Open-Verifik/verifik-mcp)
