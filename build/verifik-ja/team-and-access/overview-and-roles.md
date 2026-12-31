# Team & Access の概要とシステムロール

> Verifik のスタッフ RBAC モデルの総合ガイド。アクター、評価パイプライン、8 つの組み込みロール、カスタムロール、エンドポイントポリシー、JIT アクセス申請、変更不可の監査ログを説明します。
> Canonical docs: https://docs.verifik.co/verifik-ja/team-and-access/overview-and-roles/

Verifik のワークスペースでは、請求の所有者（**ワークスペースオーナー**）、委任された担当者（**スタッフ**）、スコープ付きのマシン認証情報（**サブチーム API キー**）が分離されています。保護されたすべての `/v2/...` リクエストは、**モジュールとアクションの RBAC**、**エンドポイントの許可リスト/ブロックリスト**、**サブチームのスコープと月次予算**、**コストセンター（CECO）ポリシー**、**ジャストインタイム（JIT）の一時的な権限付与**、**変更不可の監査証跡**を組み合わせた、決定論的な多層アクセス制御パイプラインを通過します。

> **INFO: 影響のない後方互換性**
スタッフ RBAC ポリシー、カスタムロール、サブチームを設定していないワークスペースは、破壊的変更なしでこれまでどおり動作します。
- **ワークスペースオーナー**と **SuperAdmin** には、スタッフのロール制限、チームスコープ、予算ロックは一切適用されません。
- **未設定のアカウント**（`ClientSettings` がない、または `staffAccessPolicy.teamScopedVisibility` が無効）では、読み取りにも書き込みにもチームスコープによる絞り込みは適用されません。
- **従来のスペイン語のロールスラッグ**（`administrador`、`desarrollador`、`contabilidad`、`empleado`）は、対応する正規のシステムプリセットに自動的に変換されます。
- **スタッフではないエンドユーザーのセッション JWT**（`staffId` のない SmartEnroll や SmartAccess の申請者セッションなど）は、スタッフ用 RBAC ミドルウェアを問題なく通過しますが、`owner_only` エンドポイントでは引き続きブロックされます。

---

## アクターとトークンの種類

| アクター / 認証情報 | JWT クレームの構成 | ロール / スコープの動作 | 代表的なユースケース |
| --- | --- | --- | --- |
| **ワークスペースオーナー** | `staffId` も `teamId` もない `clientId` | 全権限（`*`）。ワークスペース設定の削除と、すべてのチーム・ロールの管理が可能 | アカウント作成者、セキュリティと請求の最上位管理者 |
| **スタッフ** | `clientId` + `staffId` | 有効なロール/個別設定/JIT 権限、エンドポイントポリシー、チームスコープに従う | ポータルの利用者、国の責任者、監査担当者 |
| **チームスコープの API キー** | `clientId` + `teamId` | 1 つのサブチームの `monthlyBudget`、`endpointPolicy`、CECO ロック、所有権に紐づく | バックエンドのマイクロサービス、国別ワーカー、バッチスクリプト |
| **エンドユーザーのセッション JWT** | `staffId` のないセッショントークン（`appRegistrationId` など） | スタッフ権限チェックの対象外。`owner_only` の管理操作はブロック | エンドユーザーの KYC、ライブネス、ログインのフロー |

---

## アクセス評価パイプライン

認証済みスタッフまたはチーム API キーからのリクエストはすべて、外部の登録機関への照会や課金が行われる前に、厳密な順序で評価されます。

```text
Incoming Request (Authorization: Bearer <JWT>)
   │
   ├─► 1. JWT Verification & Revocation Check
   │      (client JWTPhrase for owner tokens; staff JWTPhrase for staff tokens)
   │
   ├─► 2. Effective Permission Resolution (Staff)
   │      customPermissions || customRole.permissions || DEFAULT_MATRIX[role]
   │      + Active non-revoked temporaryGrants
   │      - Hard Owner-only guardrail (workspaceSettings.delete = false)
   │
   ├─► 3. Route Module/Action RBAC Check
   │      Requires (resource, action) → 403 insufficient_staff_permissions
   │
   ├─► 4. Endpoint Policy Evaluation (Staff > Team > Role)
   │      mode: "all" | "allowlist" | "blocklist" on /v2/... path
   │
   ├─► 5. Sub-Team Budget & CECO Lock Check (API lookups & SmartReports)
   │      - Active & monthly/feature budget OK → 403 team_paused / team_budget_exceeded
   │      - Valid x-cost-center vs allowedCostCenters → 400 cost_center_not_allowed_for_team
   │
   ├─► 6. Team-Scoped Visibility Filter (when teamScopedVisibility = true)
   │      Read union: primary team + additionalTeams + parentTeam descendants
   │      Cross-team mutation → 403 team_out_of_scope
   │
   └─► 7. Immutable Audit Trail (StaffAuditLog)
          Logs actor, action, resourceType, team, IP, userAgent, metadata
```

---

## 権限決定の優先順位とガードレール

スタッフの有効な権限を計算する場合（`GET /v2/staff/me/permissions`）:

1. **カスタムロール（`customRole`）**: スタッフが `ClientRole` を参照している場合は、そのロールの正規化されたマトリクスが基準になります。それ以外の場合は組み込みのシステムプリセット（`DEFAULT_MATRIX_CODES[role]`）が使われます。
2. **スタッフ個別の設定（`customPermissions`）**: `Staff` レコードに直接設定した場合、ロールのマトリクスに代わって `customPermissions` が基準になります。
3. **一時的な権限付与（`temporaryGrants`）**: `expiresAt` が未来の日時（恒久的な付与の場合は `null`）で、取り消されていない有効な権限が加算的に統合されます（`true` は付与された `(resource, action)` の組だけを許可し、無関係なモジュールは広げません）。
4. **従来のカスタムロールとの互換性**: `smartReportsResults` の導入前に作成されたカスタムロールは、`smartReportsResults` を明示的に設定しない限り、`smartReportsBatch` のフラグを自動的に引き継ぎます。
5. **オーナー専用の保護**: `workspaceSettings.delete` は、すべてのスタッフロールと個別設定で常に `false` に固定されます。
6. **権限昇格の防止**: どのスタッフも（`admin` や `team_manager` を含む）、自分の有効な権限を超えるロールの作成・割り当てや個別設定の付与はできません。試みると `403 cannot_escalate_permissions` が返されます。

---

## 組み込みシステムロール

招待されたスタッフには、**変更不可の 8 つの組み込みシステムプリセット**のいずれか（または `POST /v2/client-roles` で作成したテナント固有のカスタムロール）が割り当てられます。

| ロールスラッグ | 担当者像 | 主な権限 | 主な制限と境界 |
| --- | --- | --- | --- |
| `admin` | ワークスペース管理者 | 全運用モジュールの CRUD、実行、承認、エクスポート。`team.readAll` + `team.manageOwnTeam`。API キーの管理 | ワークスペース設定の削除（`workspaceSettings.delete`）と、自身の権限上限を超える昇格は不可 |
| `team_manager` | 国 / 部門の責任者 | スタッフ、配下のサブチーム、月次予算、アクセス申請（`team.manageOwnTeam`）、運用、CECO 明細書のエクスポート（`billingUsage.export`）を管理 | 自分の `team`、`additionalTeams`、`parentTeam` の配下に厳密に限定。ワークスペースのクレジット/カード、API キーの作成、同列チームへのアクセスは不可 |
| `compliance_officer` | KYC / KYB と車両の審査担当者 | KYC・KYB 案件の承認/却下、SmartFleet のルール/アラートの確認、チェックの実行、コンプライアンスレポートのエクスポート | API キーの管理、請求の変更、チームの管理は不可 |
| `developer` | 連携エンジニア | SmartCheck Playground の全機能、プロジェクト/フロー、テンプレート、Webhook（`manageKeys`）、API キー（`create`/`delete`/`manageKeys`）、技術的な照会 | KYC/KYB の手動承認、請求管理、チーム管理は不可 |
| `finance` | 請求と会計 | クレジット、カード、サブスクリプション、請求書、コストセンター（`CO`/`CECO`）、利用状況/CECO 明細書のエクスポートを管理 | 個人情報の記録（`SmartEnroll`、`SmartBusiness`）、API Playground、API キーへのアクセスは一切不可 |
| `operator` | 日常の検証業務 | API チェック、SmartScan、生体認証、SmartBatch のプリセット/ジョブ、SmartLinks、車両の運用更新を実行 | チーム、請求、API キーの管理と、主要な設定の削除は不可 |
| `report_builder` | ドキュメントテンプレート設計者 | SmartReport テンプレートとバッチ設定を設計（`smartReportsTemplates` と `smartReportsBatch`） | 実行済みレポートの結果（`smartReportsResults`）、申請者の個人情報、API キー、請求へのアクセスは一切不可（`allowAccessRequests: false`） |
| `viewer` | 完全読み取り専用の監査担当者 | ダッシュボード、記録、モニタリング状況、利用サマリー、個人情報を含まないレポートの閲覧のみ | 変更、実行、エクスポート、管理操作は一切不可 |

### 従来のロールスラッグの変換

| 従来のスラッグ | 変換先の正規ロール |
| --- | --- |
| `administrador` | `admin` |
| `desarrollador` | `developer` |
| `contabilidad` | `finance` |
| `empleado` | `operator` |
| *認識されない文字列すべて* | `viewer`（安全のための最小権限） |

> **TIP: 27 モジュールの全マトリクスが必要ですか？**
全モジュールのリソースキー、アクションコード（`RCUDEAXKLM`）、エンドポイント一覧、エラー一覧、24 個の MCP ツールについては、[API・権限マトリクス・MCP リファレンス](/verifik-ja/team-and-access/api-and-permissions-reference)をご覧ください。

---

## カスタムロールとエンドポイントポリシー

ワークスペースの管理者とオーナーは、すべての組み込みプリセットの確認、プリセットを複製しての利用、エンドポイントごとの URL ポリシー（`mode: "all" | "allowlist" | "blocklist"`）を設定したカスタムロールの作成ができます。

#### cURL

```bash
# 1. Inspect the live catalog (resources, actions, built-in presets, custom roles)
curl -X GET https://api.verifik.co/v2/client-roles/catalog \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 2. Duplicate a built-in role preset (for example report_builder or operator)
curl -X POST https://api.verifik.co/v2/client-roles/report_builder/duplicate \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Senior Template Designer",
    "slug": "senior-template-designer",
    "description": "Designs SmartReport templates with export preview access"
  }'

# 3. Create a custom role with an endpoint allowlist policy
curl -X POST https://api.verifik.co/v2/client-roles \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia KYC Reviewer",
    "basedOn": "compliance_officer",
    "allowAccessRequests": true,
    "requestableResources": ["smartReportsResults", "smartBusinessRecords"],
    "endpointPolicy": {
      "mode": "allowlist",
      "features": ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"]
    }
  }'
```

#### JavaScript

```javascript
const headers = {
  Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
  "Content-Type": "application/json",
};

// Create a country-restricted KYC Reviewer custom role
const response = await fetch("https://api.verifik.co/v2/client-roles", {
  method: "POST",
  headers,
  body: JSON.stringify({
    name: "Colombia KYC Reviewer",
    basedOn: "compliance_officer",
    allowAccessRequests: true,
    requestableResources: ["smartReportsResults", "smartBusinessRecords"],
    endpointPolicy: {
      mode: "allowlist",
      features: ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"],
    },
  }),
});

const { data } = await response.json();
console.log("Created role:", data._id);
```

---

## ジャストインタイム（JIT）のアクセス申請と取り消し

スタッフが制限されたリソースにアクセスした場合や、サブチームの予算を使い切った場合、Verifik は `canRequestAccess: true` とともに `403` を返します（`allowAccessRequests` の既定値が `false` の `report_builder` のように、ロールで無効になっている場合を除く）。

1. **申請の送信（`POST /v2/staff-access-requests`）**: `type` には `"resource_access"`、`"role_upgrade"`、`"budget_increase"` を、希望期間には `"24h"`、`"7d"`、`"30d"`、`"permanent"` を指定できます。
2. **自分の申請の確認（`GET /v2/staff-access-requests/mine`）** または **取り消し（`POST /v2/staff-access-requests/:id/cancel`）**。
3. **スコープに応じた承認/却下**:
   - ワークスペースオーナーと `team.readAll` を持つ管理者は、ワークスペースのすべての申請を審査します。
   - `team_manager` の責任者は、自分のサブチーム、追加のサブチーム、配下のサブチームに属するスタッフの申請**のみ**を承認または却下できます（それ以外は `403 team_out_of_scope`）。
4. **即時の取り消し**:
   - 一時的な権限を直ちに失効させるには、`POST /v2/staff-access-requests/:id/revoke`（または `DELETE /v2/staff/:id/grants/:grantId`）を呼び出します。
   - `POST /v2/staff/:id/revoke-session` を呼び出すと、スタッフの `JWTPhrase` が更新され、有効なスタッフ JWT がすべて直ちに無効になります。

#### cURL

```bash
# Staff submits a 7-day temporary access request
curl -X POST https://api.verifik.co/v2/staff-access-requests \
  -H "Authorization: Bearer $STAFF_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "resource_access",
    "requestedResource": "smartReportsResults",
    "requestedAction": "read",
    "requestedDuration": "7d",
    "reason": "Temporary incident audit for Colombia November batch"
  }'

# Team Manager or Admin approves or revokes the request
curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/approve \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{"reviewNotes": "Approved for Q4 reconciliation"}'

curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/revoke \
  -H "Authorization: Bearer $MANAGER_JWT"
```

#### JavaScript

```javascript
// Approve a pending access request as a Team Manager or Admin
await fetch(
  `https://api.verifik.co/v2/staff-access-requests/${requestId}/approve`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MANAGER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reviewNotes: "Approved for Q4 reconciliation" }),
  }
);

// Immediately revoke a staff member's active JWT sessions
await fetch(`https://api.verifik.co/v2/staff/${staffId}/revoke-session`, {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.MANAGER_JWT}` },
});
```

---

## 変更不可の RBAC・チーム監査証跡

セキュリティ上重要な変更はすべて、実行者の身元、対象リソース、サブチームのコンテキスト、IP アドレス、ユーザーエージェント、構造化された差分メタデータを含む変更不可の `StaffAuditLog` ドキュメントとして記録されます。

- **エンドポイント**: `GET https://api.verifik.co/v2/staff-audit-logs`
- **必要な権限**: `team.read`
- **スコープに基づく表示範囲**: 全体管理者（`team.readAll`）はワークスペースの全ログを閲覧できます。`team_manager` は、自分が管理するサブチーム（`team` + `additionalTeams` + 配下）に関連するイベントか、自分が発生させたイベントのみを閲覧できます。
- **クエリパラメータ**:
  - `team`: サブチームの ObjectId で絞り込み
  - `action`: イベントのアクション名の完全一致で絞り込み（例: `staff.update`、`staff.invite`、`team.create`、`team.api_key_create`、`access_request.approve`、`smart_report.signed_download`）
  - `resourceType`: `staff` | `team` | `clientRole` | `staffAccessRequest` | `clientSettings` | `smartReport` | `smartReportTemplate` | `batchConfiguration`
  - `startDate`、`endDate`: ISO-8601 形式の日時の範囲
  - `page`、`limit`: ページネーション（`limit <= 200`）
  - `format`: `json`（既定）または `csv`（表計算の数式接頭辞 `=`、`+`、`-`、`@`、タブ、CR を無害化）

```json
{
  "data": [
    {
      "_id": "6741f09a2b3c4d5e6f708111",
      "client": "674011112222333344445555",
      "team": "6740aaaa1111222233334444",
      "actorType": "staff",
      "actorEmail": "latam-lead@company.com",
      "action": "access_request.approve",
      "resourceType": "staffAccessRequest",
      "resourceId": "6741ef102b3c4d5e6f708001",
      "ipAddress": "198.51.100.12",
      "createdAt": "2026-11-27T18:22:10.412Z"
    }
  ],
  "meta": { "page": 1, "limit": 50, "total": 1 }
}
```

## 次のステップ

- [サブチーム、階層、表示範囲](/verifik-ja/team-and-access/sub-teams-and-visibility)
- [複数国エンタープライズの設定ガイド](/verifik-ja/team-and-access/multi-country-setup-guide)
- [API・全権限マトリクス・MCP リファレンス](/verifik-ja/team-and-access/api-and-permissions-reference)
