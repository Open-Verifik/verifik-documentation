# サブチーム、階層、スコープ別の表示範囲

> 階層型サブチーム（parentTeam）、副次的な所属（additionalTeams）、月次およびエンドポイント別の予算、コストセンターのロック、チーム API キーを使って、国や事業部ごとにデータを分離します。
> Canonical docs: https://docs.verifik.co/verifik-ja/team-and-access/sub-teams-and-visibility/

サブチームを使うと、複数の国、ブランド、部門を持つ企業が 1 つの Verifik 請求ウォレットで運用しながら、機微な個人情報の記録の分離、月次支出上限の適用、コストセンター（CECO）のロック、スコープ付きサーバー間 API 認証情報の発行を行えます。

---

## サブチームのモデルと `parentTeam` の階層

各サブチームは任意で **`parentTeam`** に紐づけられ、ワークスペースを複製せずに地域や部門単位の継承を整理できます。

```text
Workspace (Owner / Global Admin)
 ├── LATAM Regional (parentTeam: null, team_manager sees all children)
 │    ├── Colombia Ops (parentTeam: LATAM Regional, CECO: CO-OPS, $1,500/mo)
 │    └── Mexico Ops   (parentTeam: LATAM Regional, CECO: MX-OPS, $2,000/mo)
 └── Shared Risk Templates (visibility: "workspace" blueprints, no PII results)
```

- **循環の検出**: チームの作成・更新時に上位の系統を検証し、直接の自己参照と推移的なループ（`A -> B -> A`）を拒否します。
- **安全な削除（`DELETE /v2/teams/:id`）**:
  - 直属の子チームは、削除されたチームの `parentTeam`（ルートチームだった場合は `null`）に自動的に付け替えられます。
  - `Staff.additionalTeams` 内の参照は自動的に削除・整理されます。
  - クエリまたは本文で `reassignToTeamId` を渡すと、主所属のスタッフとチーム所有のリソースをアトミックに移行できます。

---

## 主所属（`team`）と副所属（`additionalTeams`）の比較

Verifik では、スタッフの**主チーム**と**副次的な所属**を区別します。

- **`team`** *（主サブチーム）*: スタッフがポータルで操作した際に、新しく作成されたレポート、バッチ、プロジェクト、照会の帰属先となる唯一の基準チームです。
- **`additionalTeams`** *（副次的な配列、チーム ID は最大 20 件）*: スタッフアカウントを重複して作成せずに、部門をまたぐ読み取りアクセス（`team_manager` の場合は配下の管理権限も）を付与します。

どのスタッフについても、実際に表示されるサブチームの集合（`teamIds`）は次の和集合です。

`primary team` ∪ `additionalTeams` ∪ `all recursive parentTeam descendants`

> **WARNING: 権限昇格の防止と書き込みの境界**
`additionalTeams` は（ロールに応じて）閲覧と管理の可視性を付与しますが、`POST`/`PUT` によるリソース作成は引き続き、実行者に許可されたスコープ内のチームに紐づきます。呼び出し元の管理スコープ外のチームを指定すると `403 team_out_of_scope` が返されます。

---

## 月次予算、エンドポイント別の上限、増額

各サブチームは UTC の請求月単位でクレジット消費をリアルタイムに追跡し、外部の検証プロバイダーを呼び出す前に上限を適用します。

| フィールド | 目的 | 動作 |
| --- | --- | --- |
| `status` | `"active"` or `"paused"` | 一時停止中のチームは直ちに `403 team_paused` を返す |
| `monthlyBudget` | ワークスペースのクレジット上限（USD）。無制限の場合は `null` | API 照会と従量課金の SmartReports の実行前に評価 |
| `budgetEnforcement` | `"hard"`（既定）または `"soft"` | `"hard"` は `>= 100%` で `403 team_budget_exceeded` を返してブロック。`"soft"` は警告メタデータ/アラートを出しつつ実行を許可 |
| `featureBudgets` | `{ endpointPrefix, monthlyLimit }` の上限の配列 | 高額なソース（例: `/v2/co/runt/vehiculo`）の上限を個別に設定し、超過時は `403 team_feature_budget_exceeded` を返す |

### 一時的・定期的な予算の増額（`POST /v2/teams/:id/boost`）

地域チームがキャンペーン中に月次上限に達した場合、`team_manager`（自分の配下のみ）または全体管理者は、チームの基本ポリシーを編集せずに枠を追加できます。

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEAM_ID>/boost \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 250,
    "mode": "current_month",
    "reason": "Month-end driver onboarding surge"
  }'
```

---

## コストセンター（CECO）のロックと決定順序

サブチームは Verifik のコストセンター（`POST /v2/cost-centers`）に直接紐づくため、すべての検証呼び出しと SmartReport の実行に正確な会計上の帰属が付きます。

- **`defaultCostCenter`**: そのサブチームの呼び出し元（スタッフまたはチーム API キー）が `x-cost-center` ヘッダーを省略した場合に自動的に付与されます。
- **`allowedCostCenters`**: チームに許可されたコストセンター ID のリスト。
- **`enforceCostCenter`**: `true` の場合、`[defaultCostCenter, ...allowedCostCenters]` に含まれない `x-cost-center` を指定したリクエストは、外部での実行や課金の**前に** `400 cost_center_not_allowed_for_team` で拒否されます。

---

## チーム単位の表示範囲（`teamScopedVisibility`）と共有設計

従来のアカウントでは、既定で、モジュールの読み取り権限を持つすべてのスタッフがワークスペース全体の記録を閲覧できます。サブチームを厳密に分離するには、`PUT /v2/client-settings`（または **Team & Access → Access Policy**）で `staffAccessPolicy.teamScopedVisibility: true` を設定します。

有効にすると、`team.readAll` を持たない呼び出し元は、次の **11 のリソースコレクション**で有効な `teamIds` の範囲に制限されます。

1. `SmartReport`
2. `SmartBatch`
3. `BatchConfiguration`
4. `SmartReportTemplate`
5. `Project`
6. `ProjectFlow`
7. `AppRegistration`
8. `DocumentValidation`
9. `BiometricValidation`
10. `APIRequest`（照会と利用の履歴）
11. `StaffAuditLog`

### 共有の設定設計（`visibility: "workspace"`）

中央の設計者（`report_builder` など）が再利用可能なテンプレートを作成し、各国チームが個別に実行する場合:

- `SmartReportTemplate`、`BatchConfiguration`、`Project`、`ProjectFlow` は **`visibility: "workspace"`** に対応しています。
- どのサブチームのスタッフも共有の設計を**閲覧**・実行できますが、その結果である**実行記録、PDF、申請者の個人情報（`SmartReport`、`SmartBatch`、`AppRegistration`）は、実行したチーム内に厳密に限定**されます。
- `POST /v2/teams/:id/assign` を使うと、既存の資産を一括で割り当てたり、共有設計の公開範囲を切り替えたりできます。

---

## チームスコープの API キー（`POST /v2/teams/:id/api-keys`）

スコープのないワークスペーストークンを各国のマイクロサービスに配布する代わりに、専用のサブチーム API キー（`{ clientId, teamId }`）を発行してください。

#### cURL

```bash
# 1. Mint a Sub-Team API key
curl -X POST https://api.verifik.co/v2/teams/<CO_TEAM_ID>/api-keys \
  -H "Authorization: Bearer $OWNER_OR_ADMIN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "colombia-kyc-worker",
    "expiresIn": "1y"
  }'

# 2. Call any lookup or SmartReport endpoint using that Team API Key
curl -X POST https://api.verifik.co/v2/smart-reports/run \
  -H "Authorization: Bearer $CO_TEAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": { "documentType": "CC", "documentNumber": "123456789" },
    "mode": "sync",
    "generatePdf": true
  }'
```

#### JavaScript

```javascript
// Execute a SmartReport run with a Team-Scoped API Key
// Automatically attributes CECO, checks team monthlyBudget, enforces endpointPolicy,
// and tags the resulting SmartBatch + SmartReport with team = <CO_TEAM_ID>.
const res = await fetch("https://api.verifik.co/v2/smart-reports/run", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.CO_TEAM_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    systemKey: "co.citizen.comprehensive",
    inputs: { documentType: "CC", documentNumber: "123456789" },
    mode: "sync",
    generatePdf: true,
  }),
});

const payload = await res.json();
```

ワークスペース設定で **`staffAccessPolicy.requireTeamApiKeys: true`** を有効にすると、`teamId` クレームのない通常のクライアント API キーは、API 実行エンドポイントで `403 team_api_key_required` により拒否されます。

> **TIP: このセクションの続き**
- 複数の国に展開する準備はできましたか？[複数国エンタープライズの設定ガイド](/verifik-ja/team-and-access/multi-country-setup-guide)をお読みください。
- 正確なマトリクスコード、エラーペイロード、MCP ツール名が必要ですか？[API・全権限マトリクス・MCP リファレンス](/verifik-ja/team-and-access/api-and-permissions-reference)をご覧ください。
