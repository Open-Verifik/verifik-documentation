---
id: console-setup-and-playground
title: コンソール設定ウィザード & プレイグラウンド
description: 任意の DPO 項目、統合 HumanID トグル、ワンクリックテストコールバック、インタラクティブ Step-Up プレイグラウンド、拡張ログイン履歴インスペクタにより 30 秒以内で SmartAccess プロジェクトを開始できます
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

MFA ポリシーを設定する前に、単一の Stage 1 グリッド上で任意のサインイン方式の組み合わせを有効化できます。

- **Phone OTP**（`SMS` / `WhatsApp`）
- **Email OTP**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **HumanID サインイン**（`loginSettings.humanId`）: 顔認証・生体検知の方法です。HumanID を発行するプロジェクトが必要です。[HumanID の発行元を選ぶ](#human-id-source)を参照してください。

### HumanID サインイン: HumanID の発行元を選ぶ {#human-id-source}

HumanID サインインは、SmartAccess の顔認証・生体検知の方法です。HumanID は登録時に発行されるため、SmartAccess プロジェクトには、利用者を登録するプロジェクトを指定する必要があります。

1. ログイン方式で **HumanID サインイン** をオンにします。
2. **HumanID の発行元** で、利用者を登録する SmartEnroll プロジェクトを選びます。そのプロジェクトの HumanID だけがサインインできます。
3. SmartEnroll プロジェクトがまだない場合は、**SmartEnroll プロジェクトを作成** を選びます。新しいタブで開きます。作成後に戻り、**一覧を更新** を選びます。

SmartEnroll プロジェクトは企業向けではなく個人向けで、次の条件を満たす必要があります。

- 公開中であること。
- HumanID がオンであること。
- 登録時にメールアドレスまたは電話番号を求め、メール、SMS、または WhatsApp でコードを送信すること。コードがないと連絡先が本人のものか確認できず、サインインの判定に使えません。
- デモモードではないこと。デモモードでは固定のテストコードが通るため、サインインの判定に使えません。

選んだプロジェクトがこれらの条件をすべて満たすまで、設定は先に進みません。

:::caution
SmartEnroll プロジェクトをリンクすると、そのプロジェクトで新しく発行される HumanID は Verifik のサインインでのみ開けるようになります。そのプロジェクトの HumanID を API でご自身で開いている場合は、ここでリンクしないでください。
:::

#### API で設定する

SmartAccess プロジェクトのフローに、設定とリンクを保存します。

```json
{
  "loginSettings": {
    "humanId": true,
    "humanIdBilling": "active_user"
  },
  "security": {
    "linkedProjects": [
      { "project": "YOUR_SMARTENROLL_PROJECT_ID", "flowType": "onboarding", "target": "personal" }
    ]
  }
}
```

| `loginSettings.humanId` | 意味 |
| --- | --- |
| `true` | HumanID サインインはオンです。利用可能なソースがないと、フローを有効にできません。 |
| `false` | ソースがリンクされていても、HumanID サインインはオフです。 |
| 未設定 | リンクされた SmartEnroll プロジェクトはソースになりません。HumanID サインインは、リンクされた HumanAuthn プロジェクトでのみ使用できます。 |

- **HumanAuthn** プロジェクトもソースにできます（`flowType: "humanAuthn"`）。有効で、同じアカウントに属し、検証者キーを持ち、デモモードではない必要があります。
- SmartEnroll プロジェクトの検証者キーは、HumanID サインインをオンにしてリンクすると自動で作成されます。キーが表示されることはありません。
- `security.linkedProjects` を含めずに保存した場合、保存済みのリンクは維持されます。
- `loginSettings.allowDirectHumanIdInput` は別の設定です。メールアドレスや電話番号の代わりに、HumanID を QR 画像またはテキストで提示できるかどうかを決めます。

フローの保存時に、次のエラーが返ることがあります。

- **HTTP `400` (`human_id_source_required`)**: HumanID サインインがオンの有効なフローに、利用可能なソースがリンクされていません。
- **HTTP `400` (`human_id_source_contact_not_verified`)**: リンクされた SmartEnroll プロジェクトが、登録時にメールアドレスまたは電話番号へコードを送信していません。
- **HTTP `400` (`human_id_source_demo_mode`)**: リンクされたプロジェクトがデモモードです。そのプロジェクトのデモモードをオフにしてください。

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
