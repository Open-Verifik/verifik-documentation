---
id: console-setup-and-playground
title: コンソール設定ウィザード & プレイグラウンド
description: 任意の DPO 項目、統合 HumanAuthn トグル、ワンクリックテストコールバック、インタラクティブ Step-Up プレイグラウンド、拡張ログイン履歴インスペクタにより 30 秒以内で SmartAccess プロジェクトを開始できます
slug: /access/console-setup-and-playground
---

# コンソール設定ウィザード & プレイグラウンド

[Verifik SmartAccess コンソール](https://ai.verifik.co/smart-access/projects) は初期設定、インタラクティブ Step-Up テスト、認証監査インスペクションを効率化し、開発者が 30 秒以内で構築からライブテストまで到達できるようにします。

---

## 1. 30 秒設定ウィザード

### Step 0 — 高速基本構成（DPO 入力任意）

新規 SmartAccess プロジェクトの作成に必須なのは **Project Name** と許可された国のみです。

- **折りたたみ可能な Compliance / DPO (Optional):** データ保護責任者（`dataProtection.name`、`email`、`address`）の各項目は折りたたみ可能な `<details>` セクション（**Compliance / DPO (Optional)**）内に配置されており、Step 0 での `required` バリデーションによるブロックはありません。
- **下書き・編集状態の保持:** 新規プロジェクトではデフォルトで折りたたまれ、すでに DPO 情報が保存されている既存プロジェクトを編集する際は自動的に展開されます。

### Step 1 — 統合ログイン方式グリッド

ライブネスしきい値（`livenessMinScore`、`compareMinScore`）や MFA ポリシーを調整する前に、単一の Stage 1 グリッド上で任意の認証要素の組み合わせを有効化できます。

- **Phone OTP**（`SMS` / `WhatsApp`）
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **Biometric Liveness**
- **HumanAuthn (Zero-Knowledge HumanID)**（`loginSettings.allowDirectHumanIdInput`） — プライマリログイン方式グリッドおよびライブ Sign-In プレビューに直接統合されています。

---

## 2. ワンクリック Verifik テストコールバック

設定ウィザード（Step 2）および **Project Detail → Integrations / OIDC** の両方で、**Redirect URL**（`integrations.redirectUrl`）と **OAuth Redirect URIs**（`projectFlow.oauth.redirectUris`）の横にある **Use Verifik Test Callback** をクリックしてください。

- ログイン後リダイレクト URL に `${origin}/smart-access-callback`（例: `https://verifik.app/smart-access-callback`）を設定し、未登録であれば `oauth.redirectUris` に追加して即座にインラインでステータスを表示します。
- ホステッドコールバックルートを開くと、返却された OIDC `code`/`state` やログイントークンを検証し、`?step_up_proof=...&challenge_id=...` 付きで戻った場合にはワンクリックコピーボタンとデコード済み JWT クレームを備えた専用の **Step-Up Proof Received** カードを描画します。

---

## 3. インタラクティブ Step-Up プレイグラウンド

**Project Detail → Security** の画面内で、バックエンドのボイラープレートコードを書くことなく [Step-Up 認証](/verifik-ja/access/step-up-authentication) をエンドツーエンドでテストできます。

1. **対象ユーザーとアクションの選択:** 既存の `AuthUser` を選択（または `email` / `authUserId` を入力）し、プリセットの `actionType`（`wire_transfer`、`change_email`、`delete_account`、`export_keys` またはカスタム）を選んで `actionMetadata` JSON を編集します。
2. **許可方式の選択:** サポートされる 5 つの検証要素（`totp`、`passkey`、`face_liveness`、`human_id`、`kyc`）から任意の組み合わせを切り替えます。
3. **テストコールバック許可と起動:** `POST /v3/auth/step-up` を呼び出して `challengeId`、`actionHash`、有効期限を表示し、`https://access.verifik.co/step-up/:challengeId?returnUrl=...` の起動・コピー用リンクを提供します。
4. **Proof トークンの検証:** `/smart-access-callback` から返却された `verifik.step_up+jwt` を **Verify Proof Token** パネルに貼り付けると、`POST /v3/auth/step-up/verify` が呼び出され、検証ステータス、`verifiedMethod`、`amr`、`actionHash` 一致結果およびデコード済みクレームを確認できます。

---

## 4. 拡張ログイン履歴インスペクタ

**Project Detail → Records** では、すべての `AppLogin` イベントがレスポンシブなセマンティックテーブル（狭い画面ではスタックカードへ自然に折り畳み）として表示され、次の情報を確認できるネイティブ `<dialog>` 詳細インスペクタが利用できます。

- **IP アドレスと地理情報（Geo Location）**
- **デバイス概要、User-Agent、フィンガープリントハッシュ**
- **ボット & リスクスコアバッジ**（`accessControlLog` に基づく発火済みリスクポリシーとアタックモード状態を含む）
- **認証方式、`AMR` および `ACR` レベル**（`aal1` / `aal2`）
- ブロックまたは拒否されたログイン試行の **失敗理由**

---

## 関連ガイド

- [Access API 概要](/verifik-ja/access)
- [SmartAccess SDK (`@verifik/access*`)](/verifik-ja/access/sdks)
- [GA Step-Up 認証 API](/verifik-ja/access/step-up-authentication)
- [ホステッドセキュリティポータル](/verifik-ja/access/security-portal)
