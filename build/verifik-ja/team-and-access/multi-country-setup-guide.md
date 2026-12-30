# 複数国・複数部門エンタープライズの設定

> コストセンター（CECO）、階層型 Sub-Teams、国別マネージャー、分離された書類作成者、署名付き PDF リンク、月次 CECO 明細、MCP 自動化のための企業向けステップガイド。
> Canonical docs: https://docs.verifik.co/verifik-ja/team-and-access/multi-country-setup-guide/

このガイドでは、複数の国や事業部門（コロンビア、メキシコ、ペルー、チリなど）が 1 つの Verifik 請求アカウントを共有する組織の設定方法を説明します。個人情報の厳格な分離、予算の制限、署名付きレポートの共有、コストセンター（CECO）別の月次照合に対応します。

---

## ステップ 1: 国または部門ごとのコストセンター（CECO）を作成

会計区分ごとにコストセンターを作成します（`POST /v2/cost-centers`）。

#### cURL

```bash
curl -X POST https://api.verifik.co/v2/cost-centers \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "CO-OPS",
    "name": "Colombia Driver Operations",
    "country": "CO"
  }'
```

#### JavaScript

```javascript
for (const ceco of [
  { code: "CO-OPS", name: "Colombia Driver Operations", country: "CO" },
  { code: "MX-OPS", name: "Mexico Driver Operations", country: "MX" },
  { code: "PE-OPS", name: "Peru Driver Operations", country: "PE" },
]) {
  await fetch("https://api.verifik.co/v2/cost-centers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OWNER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ceco),
  });
}
```

---

## ステップ 2: 地域と国の Sub-Team 階層を構築

1. 任意で地域の親チーム（`LATAM Regional`）を作成すると、`team_manager` ロールの地域責任者がすべての国をまとめて管理できます。
2. `parentTeam`、`defaultCostCenter`、`allowedCostCenters`、`enforceCostCenter: true`、`monthlyBudget` を設定して、国別の子チームを作成します。

```bash
# 1. Parent regional team
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LATAM Regional",
    "color": "indigo",
    "description": "Umbrella team for Latin America operations"
  }'

# 2. Country child team locked to CO-OPS with $1,500/mo hard budget
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia Ops",
    "color": "emerald",
    "parentTeam": "<LATAM_TEAM_ID>",
    "defaultCostCenter": "<CO_OPS_CECO_ID>",
    "allowedCostCenters": ["<CO_OPS_CECO_ID>"],
    "enforceCostCenter": true,
    "monthlyBudget": 1500,
    "budgetEnforcement": "hard"
  }'
```

---

## ステップ 3: 厳密な分離を有効にし、共有設計を公開する

**Team & Access → Access Policy** または `PUT /v2/client-settings/:id` でワークスペースのアクセスポリシーを更新します。

```bash
curl -X PUT https://api.verifik.co/v2/client-settings/<CLIENT_SETTINGS_ID> \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "staffAccessPolicy": {
      "teamScopedVisibility": true,
      "requireTeamApiKeys": true
    }
  }'
```

- 中央のレポート設計（`SmartReportTemplates`、`BatchConfigurations`、`Projects`、`ProjectFlows`）をワークスペース共有に設定すると、各国が定義をコピーせずに同じ設計を実行できます。

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEMPLATE_TEAM_ID>/assign \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "smartReportTemplates",
    "ids": ["<TEMPLATE_ID_1>", "<TEMPLATE_ID_2>"],
    "visibility": "workspace"
  }'
```

> **CAUTION: 本番環境で `requireTeamApiKeys` を有効にする前に**
`requireTeamApiKeys: true` に切り替える**前に**、すべてのサーバー間サービスにサブチーム API キーを発行して展開してください。適用が有効になると、`teamId` クレームのない従来のクライアント API キーには直ちに `403 team_api_key_required` が返されます。

---

## ステップ 4: マネージャー、監査担当者、ドキュメント作成者のオンボーディング

- **国・地域の責任者（`team_manager`）**: `"role": "team_manager"` と `"team": ""`（または `""`）で招待します。自分の配下へのオペレーターの招待、子チームや予算の調整、アクセス申請の承認、CECO 明細書のエクスポート、自チームの監査ログの閲覧ができます。
- **複数国のレビュー担当者（`additionalTeams`）**: `POST /v2/staff` または `PUT /v2/staff/:id` に `"additionalTeams": ["", ""]` を渡すと、`team.readAll` を付与せずに代理の責任者や地域の監査担当者が複数の国を確認できます。
- **テンプレート設計者（`report_builder`）**: `"role": "report_builder"` を割り当てると、テンプレート担当者は実行結果、申請者の個人情報、API キーに一切アクセスせずに PDF レイアウトとバッチのプリセットを管理できます。

---

## ステップ 5: 署名付きリンクで生成済み PDF を安全に共有する

コンプライアンス部門や運用部門が、長期間有効な Bearer トークンを公開せずに個別のレポート PDF を外部へ共有する場合は、短期間有効な HMAC 署名付き URL を発行します（`ttlSeconds` の上限は `86400` / 24 時間）。

```bash
curl -X POST https://api.verifik.co/v2/smart-reports/<REPORT_ID>/signed-link \
  -H "Authorization: Bearer $STAFF_OR_OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "ttlSeconds": 3600,
    "rowIndex": 0
  }'
```

返された署名付き `url` を持つ人は、有効期限まで誰でも PDF をダウンロードできます。期限切れまたは改ざんされた署名には `401` / `403` が返されます。`sig` / `exp` のない通常の `GET /v2/smart-reports/:id/download` リクエストには、引き続き標準の Bearer JWT + RBAC 認証が適用されます。

---

## ステップ 6: CECO 別の月次財務明細書をエクスポートする

すべての API リクエストの支出と従量課金の SmartReport クレジットを、**コストセンター + サブチーム**単位で（CECO ごとの上位 5 エンドポイントを含めて）クレジット消費なしで照合できます。

#### cURL

```bash
# JSON breakdown
curl -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=json" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT"

# Multi-sheet Excel workbook (CECO Statement + Top Endpoints)
curl -L -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=xlsx" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT" \
  -o verifik-ceco-2026-11.xlsx
```

#### JavaScript

```javascript
const url = new URL("https://api.verifik.co/v2/usage/cost-center-statement");
url.searchParams.set("period", "2026-11");
url.searchParams.set("format", "json");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.FINANCE_OR_MANAGER_JWT}` },
});

const { data } = await res.json();
console.log("Total spend USD:", data.totals.totalSpendUsd);
console.table(data.rows);
```

JSON 出力の例:

```json
{
  "data": {
    "period": "2026-11",
    "totals": {
      "apiRequests": 18420,
      "apiSpendUsd": 921.5,
      "smartReportCreditsUsd": 142.25,
      "totalSpendUsd": 1063.75
    },
    "rows": [
      {
        "costCenterCode": "CO-OPS",
        "teamName": "Colombia Ops",
        "apiRequests": 12100,
        "apiSpendUsd": 605.0,
        "smartReportCreditsUsd": 95.0,
        "totalSpendUsd": 700.0,
        "topEndpoints": [
          { "endpoint": "/v2/co/cedula", "requests": 8400, "spendUsd": 420.0 }
        ]
      }
    ]
  }
}
```

Smart-Agent ポータルの [Settings → Usage Report](https://ai.verifik.co/settings/usage-report) では、月次 CECO 明細書を画面上で確認してエクスポートすることもできます。

---

## エンタープライズ展開のベストプラクティスチェックリスト

1. `POST /v2/teams/:id/assign` でリソースを整理しながら、**まず CECO とサブチームを作成**します（`teamScopedVisibility` はオフ）。
2. サービスごとに**サブチーム API キーを発行**し、`GET /v2/usage/cost-center-statement?format=json` で CECO の帰属を確認します。
3. `GET /v2/staff/me/permissions` と `GET /v2/staff-audit-logs` で**ロールの割り当てと監査証跡を確認**します。
4. **`teamScopedVisibility: true` を有効にし**、国ごとの分離を確認します。最後に、自動化ワーカーで有効な従来のクライアントキーがなくなったら **`requireTeamApiKeys: true`** を有効にします。

---

## MCP による設定の自動化（`https://ai.verifik.co/mcp`）

AI コーディング・運用アシスタント（Claude、Cursor、Gemini）は、Verifik の MCP サーバーにある **24 個の Team/RBAC 専用ツール**を使って、階層全体の構築、チーム API キーの発行、監査ログの確認、署名付きリンクの作成、CECO 明細書のダウンロードを直接行えます。クライアントの設定と全ツールの一覧は [API・全権限マトリクス・MCP リファレンス](/verifik-ja/team-and-access/api-and-permissions-reference#ai-agent--mcp-integration)をご覧ください。
