# API・権限マトリクス・MCP リファレンス

> 27 モジュール × 8 ロールの RBAC 権限マトリクス、REST API エンドポイントのリファレンス、構造化エラー一覧、アクセス制御を自動化する 24 の MCP ツール。
> Canonical docs: https://docs.verifik.co/verifik-ja/team-and-access/api-and-permissions-reference/

Verifik の Staff RBAC と Sub-Teams を構成する、すべてのリソースキー、アクションコード、REST API エンドポイント、構造化エラーレスポンス、MCP ツールを確認できるリファレンスです。

---

## アクションコードの凡例

Verifik は、**27 のリソース**と **10 の細かなアクション**について、`(resource, action)` の組ごとに権限を評価します。

| Code | アクションキー | 意味 |
| --- | --- | --- |
| `R` | `read` | ダッシュボード、記録、設定、ログの閲覧 |
| `C` | `create` | 記録、招待、チーム、プリセット、実行の新規作成 |
| `U` | `update` | 既存の記録、テンプレート、ロール、チームポリシーの編集 |
| `D` | `delete` | 記録、テンプレート、チームの削除、または API キーの失効 |
| `E` | `execute` | 有料照会、SmartScan、生体認証、SmartBatch の実行 |
| `A` | `approve` | KYC 案件、KYB 企業、アラート、JIT アクセス申請の承認・却下 |
| `X` | `export` | CSV/XLSX レポートのエクスポート、PDF の生成/送信/ダウンロード、署名付きリンクの発行 |
| `K` | `manageKeys` | API キー、Webhook シークレット、ワークスペースキーの発行・管理 |
| `L` | `readAll` | ワークスペース全体で Sub-Team の閲覧分離（`teamScopedVisibility`）を超えて閲覧 |
| `M` | `manageOwnTeam` | 自分のチームと子チームのメンバー、サブチーム、予算、JIT 申請の管理（`team_manager`） |

---

## 既定の全マトリクス: 27 リソース × 8 ロール

各列は、Verifik の認可エンジンの `DEFAULT_MATRIX_CODES` と一致します。

| グループ | リソースキー | 管理者 | チームマネージャー | コンプライアンス | 開発者 | 経理 | オペレーター | ドキュメント作成者 | 閲覧者 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **ホーム** | `home` | `RU` | `RU` | `R` | `R` | `R` | `R` | `R` | `R` |
| **SmartCheck** | `smartCheckPlayground` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | — |
| **SmartCheck** | `smartCheckLists` | `RCUDE` | `RCUDE` | `RCE` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartCheck** | `smartCheckHistory` | `RX` | `RX` | `RX` | `R` | `RX` | `R` | — | `R` |
| **SmartReports** | `smartReportsTemplates` | `RCUDX` | `RCUDX` | `RX` | `RCUDX` | — | `R` | `RCUDX` | `R` |
| **SmartReports** | `smartReportsBatch` | `RCUDEX` | `RCUDEX` | `RCEX` | `RCUDE` | — | `RCEX` | `RCUD` | `R` |
| **SmartReports** | `smartReportsResults` | `RX` | `RX` | `RX` | `R` | — | `RX` | — | `R` |
| **SmartFleet** | `smartFleetAssets` | `RCUDEX` | `RCUDE` | `RX` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartFleet** | `smartFleetRules` | `RCUDAX` | `RCUDA` | `RAX` | `RCUD` | — | `RA` | — | `R` |
| **SmartEnroll** | `smartEnrollProjects` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollRecords` | `RUDAX` | `RUAX` | `RUAX` | `RU` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollScan` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartEnroll** | `smartEnrollBiometrics` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartBusiness** | `smartBusinessProjects` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **SmartBusiness** | `smartBusinessRecords` | `RUDAX` | `RUAX` | `RUAX` | `R` | — | `R` | — | `R` |
| **HumanAuthn** | `humanAuthn` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **Smart Access** | `smartAccess` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **Smart Link** | `smartLinks` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartMonitor** | `smartMonitorStatus` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartMonitor** | `smartMonitorWebhooks` | `RCUDK` | `RCUD` | — | `RCUDK` | — | — | — | — |
| **SmartTools** | `smartTools` | `RCE` | `RCE` | — | `RCE` | — | `RCE` | — | — |
| **請求とプラン** | `billingCredits` | `RCUDX` | — | — | — | `RCUDX` | — | — | — |
| **請求とプラン** | `billingSubscriptions` | `RCUD` | — | — | — | `RCUD` | — | — | — |
| **請求とプラン** | `billingUsage` | `RCUDX` | `RX` | `R` | `R` | `RCUDX` | — | — | `R` |
| **開発者** | `apiKeys` | `RCDK` | — | — | `RCK` | — | — | — | — |
| **ワークスペースとチーム** | `team` | `RCUDALM` | `RCUDAM` | — | — | — | — | — | — |
| **ワークスペースとチーム** | `workspaceSettings` | `RUK` | `R` | `R` | `R` | `R` | `R` | `R` | `R` |

> **INFO: オーナー限定の制御**
`workspaceSettings.delete` は正規化時に除去され、どの Staff ロール（`admin` を含む）にも**決して**付与されません。ワークスペース設定の削除には **Workspace Owner** のトークンが必要です。

---

## REST API エンドポイント早見表

ベース URL: `https://api.verifik.co`（Bearer JWT を使えば、同じ `/v2/...` ルートを `https://ai.verifik.co` でも利用可能）。

### スタッフとセッション

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/v2/staff/me/permissions` | 呼び出し元の有効な権限、チーム、CECO ポリシー、申請ポリシーを確認 |
| `GET` | `/v2/staff` | ワークスペースのスタッフ一覧（`team_manager` は範囲限定） |
| `POST` | `/v2/staff` | スタッフを招待（`role`、`customRole`、`team`、`additionalTeams`） |
| `POST` | `/v2/staff/reinvite` | スタッフへの招待メールを再送信 |
| `GET` | `/v2/staff/:id` | スタッフ 1 名を表示 |
| `PUT` | `/v2/staff/:id` | ロール、`team`、`additionalTeams`、`customPermissions` を更新 |
| `POST` | `/v2/staff/:id/revoke-session` | スタッフの `JWTPhrase` を更新し、有効なトークンをすべて無効化 |
| `DELETE` | `/v2/staff/:id/grants/:grantId` | スタッフの一時的な権限を直ちに取り消し |
| `DELETE` | `/v2/staff/:id` | スタッフを削除 |

### カスタムロールとシステムカタログ

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/v2/client-roles/resources` | 27 のリソース定義と 10 のアクションを一覧表示 |
| `GET` | `/v2/client-roles/catalog` | リソース、組み込みロール、カスタムロールを取得 |
| `GET` | `/v2/client-roles` | テナントのカスタムロールを一覧表示 |
| `POST` | `/v2/client-roles` | カスタムロールを作成（`permissions`、`endpointPolicy`、`allowAccessRequests`） |
| `POST` | `/v2/client-roles/:id/duplicate` | 組み込みまたはカスタムロールを複製 |
| `PUT` | `/v2/client-roles/:id` | カスタムロールを更新 |
| `DELETE` | `/v2/client-roles/:id` | カスタムロールを削除（再割り当ては任意） |

### サブチーム、予算、API キー、割り当て

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/v2/teams` | Sub-Teams を一覧表示（`parentTeam`、支出、メンバー数） |
| `GET` | `/v2/teams/:id` | Sub-Team の詳細を表示 |
| `POST` | `/v2/teams` | サブチームを作成（`parentTeam`、`monthlyBudget`、CECO ロック、`endpointPolicy`） |
| `PUT` | `/v2/teams/:id` | Sub-Team の設定、メンバー、階層を更新 |
| `POST` | `/v2/teams/:id/boost` | 単発または毎月の予算増額を追加 |
| `POST` | `/v2/teams/:id/api-keys` | Sub-Team 限定の API キー JWT を発行（`{ clientId, teamId }`） |
| `POST` | `/v2/teams/:id/assign` | リソースを一括割り当て、または `visibility: "workspace"` を設定（`team.readAll`） |
| `DELETE` | `/v2/teams/:id` | サブチームを削除（子チームを付け替え、`additionalTeams` を整理） |

### アクセス申請、監査ログ、CECO、署名付きリンク

| メソッド | パス | 説明 |
| --- | --- | --- |
| `POST` | `/v2/staff-access-requests` | JIT 申請を送信（`resource_access`、`role_upgrade`、`budget_increase`） |
| `GET` | `/v2/staff-access-requests/mine` | 自分が送信したアクセス申請を一覧表示 |
| `GET` | `/v2/staff-access-requests` | ワークスペースまたはチームの保留中・過去の申請を一覧表示 |
| `POST` | `/v2/staff-access-requests/:id/approve` | 申請を承認し、権限または予算増額を有効化 |
| `POST` | `/v2/staff-access-requests/:id/reject` | 保留中の申請を却下 |
| `POST` | `/v2/staff-access-requests/:id/cancel` | 自分の保留中の申請を取り消し |
| `POST` | `/v2/staff-access-requests/:id/revoke` | 承認済みの一時的な権限を直ちに取り消し |
| `GET` | `/v2/staff-audit-logs` | 変更不可の RBAC・チーム監査証跡を照会・出力（`json` または `csv`） |
| `PUT` | `/v2/client-settings/:id` | `staffAccessPolicy` を設定（`teamScopedVisibility`、`requireTeamApiKeys`） |
| `GET` / `POST` | `/v2/cost-centers` | コストセンター（CECO）の一覧表示・作成 |
| `GET` | `/v2/usage/cost-center-statement` | CECO・サブチーム別の月次利用明細書（`json`、`csv`、`xlsx`） |
| `POST` | `/v2/smart-reports/:id/signed-link` | 短期間有効な HMAC 署名付き PDF ダウンロード URL を発行（最大 `86400` 秒） |
| `GET` | `/v2/smart-reports/:id/download` | PDF をダウンロード（HMAC の `sig` + `exp` クエリパラメータ、または Bearer JWT） |

---

## 構造化エラーのリファレンス

| HTTP | エラーの `message` / 理由 | 発生条件と解決方法 |
| --- | --- | --- |
| `403` | `insufficient_staff_permissions` | 呼び出し元に `(resource, action)` の権限がありません。真偽値 `canRequestAccess` が含まれ、UI やエージェントは `POST /v2/staff-access-requests` が可能かを判断できます（`false`: `report_builder`）。 |
| `403` | `owner_only` | Workspace Owner または SuperAdmin が必要な操作です（例: `ClientSettings` の削除）。 |
| `403` | `cannot_escalate_permissions` | Staff が、自分の有効な権限の上限を超える権限を作成・付与しようとしました。 |
| `403` | `team_out_of_scope` | 呼び出し元の `team` + `additionalTeams` + `parentTeam` の範囲外で、チームをまたぐ閲覧、書き込み、招待、申請承認を行おうとしました。 |
| `403` | `team_api_key_required` | ワークスペースで `staffAccessPolicy.requireTeamApiKeys: true` が設定されているのに、Sub-Team の API キーではなく通常のクライアントトークンが使われました。 |
| `403` | `team_paused` | 対象 Sub-Team の `status` が `"paused"` です。実行を再開するには Sub-Team を再開してください。 |
| `403` | `team_budget_exceeded` | `"hard"` モードでチームの月間クレジット上限に達しました。ペイロードに、`POST /v2/teams/:id/boost` の申請・適用に必要な情報が含まれます。 |
| `403` | `team_feature_budget_exceeded` | 対象チームのエンドポイント別プレフィックス上限（`featureBudgets`）に達しました。 |
| `400` | `cost_center_not_allowed_for_team` | 指定された `x-cost-center` ヘッダーが Sub-Team の `allowedCostCenters` / `defaultCostCenter` に含まれておらず、`enforceCostCenter: true` が設定されています。 |

---

## AI エージェントと MCP の連携 {#ai-agent--mcp-integration}

チーム、ロール、Staff、アクセス申請、監査ログ、コストセンター、CECO 明細、署名付きリンクのすべての操作は、Bearer 認証の MCP ツールとして **`https://ai.verifik.co/mcp`** で公開されています。Claude、Cursor、Gemini、Grok などのエージェントが、複数国のプロビジョニングを安全に自動化できます。

> **WARNING: MCP では Bearer JWT が必須**
`TeamRBAC` の MCP ツールにはご自身の Verifik Bearer JWT（`VERIFIK_JWT`）が必要です。認証なし、または匿名の x402 課金ルートで公開されることはありません。

#### Claude / Cursor / Gemini の MCP 設定

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_JWT"
      }
    }
  }
}
```

#### JSON-RPC の直接呼び出し

```bash
curl -X POST https://ai.verifik.co/mcp \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "usage_cost_center_statement",
      "arguments": { "period": "2026-11", "format": "json" }
    }
  }'
```

### Team・RBAC MCP ツール 24 種の一覧

| カテゴリ | MCP ツール名 | HTTP マッピング | 目的 |
| --- | --- | --- | --- |
| **サブチーム** | `teams_list` | `GET /v2/teams` | Sub-Teams、月間支出、メンバーを一覧表示 |
| **サブチーム** | `teams_create` | `POST /v2/teams` | サブチームを作成（`parentTeam`、CECO ロック、予算、ポリシー） |
| **サブチーム** | `teams_update` | `PUT /v2/teams/{id}` | Sub-Team の階層、予算、CECO ロック、メンバーを更新 |
| **サブチーム** | `teams_delete` | `DELETE /v2/teams/{id}` | Sub-Team を削除（再割り当ては任意） |
| **サブチーム** | `teams_assign_resources` | `POST /v2/teams/{id}/assign` | 資産を一括割り当て、または `visibility: "workspace"` を設定 |
| **サブチーム** | `teams_create_api_key` | `POST /v2/teams/{id}/api-keys` | `{ clientId, teamId }` の Sub-Team API キー JWT を発行 |
| **ロール** | `roles_catalog` | `GET /v2/client-roles/catalog` | リソース、8 つのシステムプリセット、カスタムロールを取得 |
| **ロール** | `roles_create` | `POST /v2/client-roles` | テナントのカスタムロールを作成 |
| **ロール** | `roles_update` | `PUT /v2/client-roles/{id}` | 既存のカスタムロールを更新 |
| **ロール** | `roles_duplicate` | `POST /v2/client-roles/{id}/duplicate` | 組み込みまたはカスタムロールを複製 |
| **ロール** | `roles_delete` | `DELETE /v2/client-roles/{id}` | カスタムロールを削除 |
| **スタッフ** | `staff_list` | `GET /v2/staff` | ワークスペースまたはチームのスタッフを一覧表示 |
| **スタッフ** | `staff_invite` | `POST /v2/staff` | ロール、`team`、`additionalTeams` を指定してスタッフを招待 |
| **スタッフ** | `staff_update` | `PUT /v2/staff/{id}` | ロール、`team`、`additionalTeams`、個別設定を更新 |
| **スタッフ** | `staff_my_permissions` | `GET /v2/staff/me/permissions` | 呼び出し元の有効な RBAC 権限とポリシーを確認 |
| **アクセス申請** | `access_requests_list` | `GET /v2/staff-access-requests` | 保留中・過去の JIT アクセス申請を一覧表示 |
| **アクセス申請** | `access_requests_approve` | `POST /v2/staff-access-requests/{id}/approve` | 申請を承認し、権限または増額を有効化 |
| **アクセス申請** | `access_requests_reject` | `POST /v2/staff-access-requests/{id}/reject` | 保留中のアクセス申請を却下 |
| **アクセス申請** | `access_requests_revoke` | `POST /v2/staff-access-requests/{id}/revoke` | 有効な一時的権限を直ちに取り消し |
| **コストセンター** | `cost_centers_list` | `GET /v2/cost-centers` | 有効な CECO コードを一覧表示 |
| **コストセンター** | `cost_centers_create` | `POST /v2/cost-centers` | コストセンターコードを作成 |
| **利用状況** | `usage_cost_center_statement` | `GET /v2/usage/cost-center-statement` | CECO + サブチームの月次明細書をエクスポート（`json`/`csv`） |
| **監査** | `staff_audit_logs_list` | `GET /v2/staff-audit-logs` | チーム単位の変更不可な RBAC 監査イベントを照会 |
| **SmartReports** | `smart_report_create_signed_link` | `POST /v2/smart-reports/{id}/signed-link` | 短期間有効な HMAC 署名付き PDF リンクを発行（最大 24 時間） |
