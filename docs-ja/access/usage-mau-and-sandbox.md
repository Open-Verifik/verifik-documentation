---
id: usage-mau-and-sandbox
title: MAU 計測 & サンドボックスモード
description: 重複排除された月間アクティブユーザー（MAU）、生体認証/Step-Up アドオン利用量の追跡、および api.verifik.co におけるサンドボックスモードの仕様を説明します
slug: /access/usage-mau-and-sandbox
---

# MAU 計測 & サンドボックスモード

SmartAccess は、UTC 月（`YYYY-MM`）単位で `AuthUser._id` をキーとしたスケーラブルな重複排除 **月間アクティブユーザー（MAU）** エンジンを用いて利用量を計測します。セクション 2 では、`https://api.verifik.co` においてサンドボックスモードが対象とする範囲と対象外となる範囲を説明します。

---

## 1. 重複排除 MAU 計測

- **二重カウントなし:** 同一の課金月内に、エンドユーザーがメール OTP、電話 OTP、マジックリンク、FIDO2 パスキー、OIDC、顔ライブネス、ゼロ知識 HumanID の複数の手段でサインインしても、**1 名のユニーク MAU**（`AuthActiveUserPeriod`）としてのみ計上されます。
- **リターン MAU の追跡:** SmartAccess は全体のユニーク MAU とあわせて、**リターン MAU（Returning MAU）**（アカウント作成日とは別の UTC カレンダー日に再訪したユーザー）を個別に追跡します。
- **生体認証 & Step-Up アドオンカウンター:** 顔ライブネス / HumanID 認証および GA Step-Up 証明は、`live.biometricAddOnUses` と `live.stepUpCompleted` に明確に計測されます。

### 利用状況サマリーの取得

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**レスポンス:**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId` は、その期間に SmartAccess のサインインで課金された HumanID を示します。`activeUsers` はアクティブユーザー単位で課金された人数、`checks` は 1 回ごとに課金されたチェック数、`amount` はクレジットの金額です。課金がない場合は 3 つとも `0` です。

---

## 2. サンドボックスモード

### SmartAccess ログインとデモプロジェクト (`project.demoMode`)

`https://api.verifik.co` では、SmartAccess のログインと Step-Up 証明は常に実際のコードやリンクを配信し、本番の MAU に計上されます。SmartAccess のサンドボックストグル（`POST /v3/auth/usage/sandbox-mode`）は公開 API では利用できず、`403 sandbox_mode_not_available_in_production` を返します。そのため上記の利用状況レスポンスにおける `sandbox.*` カウンターは `0` のままとなります。

> **デモプロジェクトと `sandbox: true` Step-Up 証明:** 本番環境で `project.demoMode: true` が設定されたデモプロジェクトは、Step-Up チャレンジ、証明 JWT、`verify` レスポンス、および `auth.step_up_completed` Webhook ペイロードに **`sandbox: true`** を出力し、**ライブ顔照合および KYC 鮮度チェックをスキップ**します。本番バックエンドはデモ/サンドボックス証明が本番アクションで受理されないよう、必ず **`sandbox !== true`** を強制する必要があります（`@verifik/access` および `@verifik/access-nextjs` のフェイルクローズなデフォルト値 `allowSandbox: false`）。

### 本人確認（Verification）API

クレジットを消費せずに本人確認 API をテストしたい場合は、`https://api.verifik.co` でアカウントを **サンドボックスモード** に切り替えてください。別のホストは存在しません。

- サンドボックスモードはアカウント設定（`/v2/client-settings`）の `sandboxMode` フラグで制御されます。アカウント所有者または API キー管理権限を持つチームメンバーのみが変更でき、既存のトークンも次のリクエストからそのフラグに従います。
- 有効な間、サンドボックス対応エンドポイントは公的機関へ照会する代わりに合成データを返し、**クレジットは消費されません**。ただし OCR Scan Studio、Scan Pro、Scan Agent は例外として通常どおり課金されます。
- テスト用書類番号: `10000001`〜`10000010` は固定の合成人物データを返します（例: コロンビア cédula エンドポイントでは `10000001` が MARIA ELENA LOPEZ GARCIA）。`90040401` は `404 Record not found.`、`90050001` は `500 Server error.` を返します。一部のエンドポイントでは各ドキュメントページに独自のテスト値が記載されています。
- 本番運用を開始する前に必ずサンドボックスモードをオフにしてください。本番リクエストは公的データソースへ照会し、通常どおり課金されます。
