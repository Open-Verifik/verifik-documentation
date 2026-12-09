# Verifik API リファレンス概要

> Verifik REST API 全体概要 — ホスト型 SmartEnroll / SmartAccess フロー、240 以上の単体 API、SmartBatch、SmartReports、管理 API。
> Canonical docs: https://docs.verifik.co/verifik-ja/api-reference/overview/

> **INFO: AI・自動インデックス**
ドキュメント全体のインデックスは [`/llms.txt`](https://docs.verifik.co/llms.txt) で取得できます。有料リクエストの前にライブのスキーマとクレジット消費を確認するには [Verifik MCP](/verifik-ja/ai/mcp) (`https://mcp.verifik.co/mcp`) を接続してください。

Verifik の REST API は **4 つの方法** で統合できます。**ホスト型フロー**で KYC・認証 UI を実行し、**単体 API** で書類・顔写真・本人・企業・車両・制裁リストを 1 回のサーバー間呼び出しで検証し、**SmartBatch & SmartReports** で複数照会を連結してスコア付き PDF レポートを生成し、**管理 API** でプロジェクト・Webhook・コストセンター・クレジット・GDPR 消去を自動化できます。

すべて共通の Bearer トークン（`Authorization: Bearer

    }
      title="単体 API"
      description="240 以上の国別公式照会に加え、Document Liveness、iBeta Level 2 生体認証、SmartScan OCR を直接呼び出します。"
      link="#standalone-apis"
      cta="単体 API を見る"
    />

    }
      title="SmartBatch & SmartReports"
      description="カタログ手順を連結し、async.verifik.co キューとスコア付き HTML/PDF レポートを実行します。"
      link="#orchestration-and-dossiers"
      cta="バッチとレポートを見る"
    />

    }
      title="管理・課金・プライバシー"
      description="プロジェクト、フロー、Webhook、コストセンター、利用量・クレジット、データ保持と削除を API 管理します。"
      link="#management-billing-and-privacy"
      cta="管理 API を見る"
    />

---

## ベース URL・認証・レスポンス形式

| サーフェス | ベース URL | 認証ヘッダー | 用途 |
| :--- | :--- | :--- | :--- |
| **メイン REST API** | `https://api.verifik.co` | `Authorization: Bearer ` | ホスト型フロー、国別照会、生体認証、OCR、管理、クレジット、利用量 |
| **非同期キューゲートウェイ** | `https://async.verifik.co` | `Authorization: Bearer ` | カタログパスに `type=queue` を付与して HTTP `202` キュー投入 |
| **Smart-Agent / レポートプロキシ** | `https://ai.verifik.co` | `Authorization: Bearer ` | クライアント JWT での `/v2/smart-reports/*`・`/v2/smart-batches/*` |
| **MCP カタログサーバー** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | アカウント別スキーマ探索（`verifik_list_catalog`, `verifik_get_feature`） |

任意のコスト配賦ヘッダー：`x-cost-center: `（[コストセンター](/verifik-ja/resources/cost-centers)）。

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| ステータス | 意味 | 主な原因 |
| :--- | :--- | :--- |
| `200` | 成功 | 同期チェック完了またはリソース返却 |
| `202` | 受付済み | キュー投入（`type=queue`）または非同期バッチ・レポート開始 |
| `401` | 認証エラー | Bearer トークン未指定・期限切れ・無効 |
| `403` | 権限なし | 機能権限不足、ポリシー制限、または OTP 不一致 |
| `404` | 見つかりません | 公的機関に該当記録なし、または ID 不存在 |
| `409` | 競合 | 必須パラメーター不足、重複登録、同期行数上限超過 |
| `429` | リクエスト過多 | レート制限または OTP 再送クールダウン（`Retry-After` を確認） |
| `504` | タイムアウト | 外部の公的機関ソースがタイムアウト |

---

## ホスト型フロー (SmartEnroll & SmartAccess) {#hosted-flows}

1. **登録を作成** — `POST /v2/app-registrations` に `project`、`projectFlow`、連絡先（`email` または `phone` + `countryCode`）を送信します。
2. **UI を提示** — ユーザーを `data.link`（有効期限 120 分）へ誘導するか、[SmartEnroll Self-Hosted](/verifik-ja/smart-enroll-self-hosted) を利用します。
3. **重複せずに再開** — 再登録（`409`）はせず、`POST /v2/app-registrations/{id}/resend-link` で 30 分有効の再開 URL を再発行します。
4. **結果を取得** — [Webhook](/verifik-ja/resources/webhooks) または `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation` を参照します。

| エンドポイント | メソッド | 用途 |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/verifik-ja/resources/app-registrations/create-an-app-registration) | `POST` | App Registration 作成と SmartEnroll リンク発行 |
| [`/v2/app-registrations/{id}`](/verifik-ja/resources/app-registrations/retrieve-an-app-registration) | `GET` | ステータスとスコア（`compareFaceVerification`, `documentValidation`）取得 |
| [`/v2/app-registrations`](/verifik-ja/resources/app-registrations/list-all-app-registrations) | `GET` | 登録一覧の取得と絞り込み |
| [`/v2/app-registrations/{id}/resend-link`](/verifik-ja/resources/app-registrations/resend-an-app-registration-link) | `POST` | 未完了登録向けの 30 分再開リンク生成 |
| [`/v2/app-registrations/{id}/sync`](/verifik-ja/resources/app-registrations/sync-app-registration-status) | `PUT` | 登録状態の同期 |
| [`/v3/auth/step-up`](/verifik-ja/access/step-up-authentication) | `POST` | ES256 JWKS 証明付きのアクション連携 AAL2 チャレンジ生成 |

---

## 単体 API（サーバー間） {#standalone-apis}

| ドメイン | 主なエンドポイント | 機能 |
| :--- | :--- | :--- |
| **Document Liveness** | [`POST /v2/document-liveness`](/verifik-ja/resources/create-a-document-liveness) | 画面リプレイ、印刷コピー、顔写真差し替え、デジタル改ざん検知とフォレンジックレポート |
| **顔生体認証** | [`POST /v2/face-recognition/liveness`](/verifik-ja/biometrics/liveness) [`POST /v2/face-recognition/compare`](/verifik-ja/biometrics/compare) [`POST /v2/face-recognition/compare-with-liveness`](/verifik-ja/biometrics/compare-with-liveness) [`POST /v2/face-recognition/search`](/verifik-ja/biometrics/search) | iBeta Level 2 ライブネス、1:1 照合、1:N 検索、ZK [HumanAuthn](/verifik-ja/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/verifik-ja/ocr-engines/scan-studio) [`POST /v2/ocr/scan-gpt`](/verifik-ja/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/verifik-ja/ocr-engines/scan-prompt) | 構造化フィールド抽出、両面書類スキャン、プロンプト抽出 |
| **OTP 通信** | [`POST /v2/communication/email`](/verifik-ja/communication/email-otp) [`POST /v2/communication/sms`](/verifik-ja/communication/sms) [`POST /v2/communication/whatsapp`](/verifik-ja/communication/whatsapp) | メール・SMS・WhatsApp でのワンタイムコード送信 |

### 国別・専門検証カタログ（240 以上）

| 製品領域 | 対象データ | ガイド |
| :--- | :--- | :--- |
| **本人確認** | 国民 ID、在留カード(CE/PPT/PEP)、税務番号、資格免許、IP・電話照会 | [eKYC ガイド](/verifik-ja/identity/ekyc-identity-verification-guide) · [コロンビア ID](/verifik-ja/identity/colombia) |
| **法人確認 (KYB)** | 企業登記、DIAN、RUES、EU VIES、SIRENE、Companies House、GLEIF LEI | [KYB ガイド](/verifik-ja/business-validation/kyb-business-verification-guide) · [RUES v3](/verifik-ja/business-validation/rues-complete-v3) |
| **車両検証** | 登録、ナンバー、VIN、保険(SOAT)、車検、違反・リコール | [車両ガイド](/verifik-ja/vehicle-validation/vehicle-data-verification-guide) |
| **運転免許** | コロンビア RUNT、チリ、ペルー、オンタリオ、フロリダ、カンザス | [運転免許](/verifik-ja/driver-validation) |
| **背景調査・制裁** | 犯罪歴、警察記録、各国 PEP、OFAC、国連、Interpol、Europol、100 以上の監視リスト | [背景調査](/verifik-ja/background-check) |
| **医療** | SISA (AR), CRM (BR), RNPI (CL), RETHUS/ADRES/RUAF (CO), メキシコ, MINSA (PA), HHS OIG | [医療検証](/verifik-ja/health) |
| **選挙・法務** | コロンビア・インド EPIC 投票情報、弁護士・訴訟・SIGEP・COPNIA | [選挙記録](/verifik-ja/voting-records) · [SmartCheck カタログ](/verifik-ja/smartcheck) |

---

## オーケストレーション & レポート (SmartBatch & SmartReports) {#orchestration-and-dossiers}

| 機能 | 主なエンドポイント | 用途 |
| :--- | :--- | :--- |
| **ワンショット Headless レポート** | [`POST /v2/smart-reports/run`](/verifik-ja/smart-reports/run-a-smart-report) | プリセット実行、`verificationScore` 算出、HTML/PDF 生成、メール・Webhook 送信（`<= 5` 行は同期 / `> 5` 行は非同期） |
| **プリセットと設定** | `GET /v2/smart-batch-presets` · `POST /v2/batch-configurations` | スキーマと `estimatedCreditsPerRow` を事前確認（[SmartReports](/verifik-ja/smart-reports)） |
| **単発非同期キュー** | `https://async.verifik.co/v2/...?type=queue` | 低速な照会を `202 Accepted` で投入し Webhook で受信（[非同期キュー](/verifik-ja/smart-batch/async-queue)） |
| **大規模バッチ** | `POST /v2/smart-batches` · `POST /v2/smart-batches/from-file` | 最大 20,000 行を連結変数（`{{results.N.*}}`）で実行（[SmartBatch](/verifik-ja/smart-batch)） |

---

## 管理・課金・プライバシー API {#management-billing-and-privacy}

| リソース | 主なエンドポイント | ガイド |
| :--- | :--- | :--- |
| **プロジェクト・フロー** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [プロジェクト作成](/verifik-ja/resources/projects/projects-create) · [フロー更新](/verifik-ja/resources/project-flows/project-flows-update) |
| **Webhook** | `POST /v2/webhooks` | [Webhook](/verifik-ja/resources/webhooks) · [Webhook 作成](/verifik-ja/resources/create-a-webhook) |
| **クレジット・アカウント** | `GET /v2/clients/me` · `GET /v2/credits` | [アカウント情報](/verifik-ja/clients/account-information) · [クレジット](/verifik-ja/resources/list-all-credit-records) |
| **利用量・コストセンター** | `GET /v2/usage` (無料, 60 req/min) · `POST /v2/cost-centers` | [Usage API](/verifik-ja/resources/usage) · [コストセンター](/verifik-ja/resources/cost-centers) |
| **チーム・アクセス管理** | サブチーム、国別分離、権限管理 | [チームとアクセス管理](/verifik-ja/team-and-access/overview-and-roles) |
| **データ保持・消去** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` | [データ保持 API](/verifik-ja/resources/data-retention/data-retention-overview) |

---

## 比較とハイブリッド構成

| | ホスト型フロー (`SmartEnroll` / `SmartAccess`) | 単体 API | `SmartBatch` & `SmartReports` |
| :--- | :--- | :--- | :--- |
| **実装コスト** | 低 — リンク発行 + Webhook | 低〜中 — 直接 HTTP 呼び出し | 低〜中 — プリセットまたは設定 |
| **エンドユーザー UI** | あり — ホストまたは Self-Hosted | なし — サーバー間のみ | なし — バックエンド / ポータル |
| **複数照会の連結** | あり — Project Flow で設定 | 1 リクエストにつき 1 機能 | あり — 連結（`{{results.N.*}}`）+ スコア + PDF |
| **実行方式** | 非同期（ユーザー操作 + Webhook） | 同期（または `async.verifik.co` で `202`） | 同期（`<= 5` 行）または非同期（`> 5` 行） |

**併用は可能ですか？** はい。ユーザー登録には **SmartEnroll**、不正・重複対策には **Document Liveness** と **Face Search**、監査向け PDF には **SmartReports**、予算とコンプライアンスには **Usage API** と **Data Retention API** を組み合わせるのが一般的です。

> **NOTE: 認証専用ドキュメント**
パスワードレス認証、OIDC/JWKS、パスキー、Step-Up 認証は [Access API](/verifik-ja/access) にまとまっています。

---

## はじめに

    }
      title="認証とトークン"
      description="メール/SMS ログインで Bearer JWT を取得するか、Smart-Agent で API キーを作成します。"
      link="/verifik-ja/authentication/api-key-access-via-email"
      cta="トークンを取得"
    />

    }
      title="SmartCheck カタログ"
      description="51 か国・240 以上の本人確認・KYB・車両・制裁エンドポイントを検索できます。"
      link="/verifik-ja/smartcheck"
      cta="SmartCheck を見る"
    />

    }
      title="Webhook 設定"
      description="SmartEnroll・SmartBatch・SmartAccess の HMAC 署名イベントを受信します。"
      link="/verifik-ja/resources/webhooks"
      cta="Webhook を設定"
    />

    }
      title="AI と MCP を接続"
      description="Cursor、Claude、VS Code から MCP 経由で安全にスキーマと消費を確認します。"
      link="/verifik-ja/ai/mcp"
      cta="MCP を接続"
    />
