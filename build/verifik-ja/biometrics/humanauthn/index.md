# HumanAuthn の概要

> HumanAuthn の紹介 - 生体認証 + 暗号技術 + ランダム性を組み合わせた革新的な認証プリミティブ
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/humanauthn/

HumanAuthn は、FIDO Alliance が策定した WebAuthn などの認証標準から一歩進んだ技術です。

その名のとおり、HumanAuthn は人間が実際にその場にいることを前提とします。これは、ユーザーが以前に登録したデバイスを検証して認証する、従来のハードウェア信頼の基点という標準に対する革新的なアプローチです。

HumanAuthn は、生体認証 + 暗号技術 + ランダム性（保存されたエントロピー）を組み合わせた、認証プリミティブであり暗号プリミティブでもあります。検証可能クレデンシャルとして機能する ID や、プライバシーを保護するデータ構造を作成できます。生体テンプレート、特徴ベクトル、鍵を保存する代わりに、保存されたランダムなエントロピーと、顔を条件とする暗号処理によって認証を行います。

HumanAuthn の中核的な特性は、**システムレベルでのゼロ知識開示**です。システムは、成否という 2 値の認証結果以外に、生体情報を一切明かしません。これはシステムの特性であり、暗号学的なゼロ知識証明プリミティブではありません。そのため、生体データが保存、再構築、検証者へ公開されることなく、顔認識でユーザーを認証できます。

---

| レイヤー | FIDO Alliance | Verifik |
| --- | --- | --- |
| フレームワーク | FIDO フレームワーク | 独自フレームワーク |
| プリミティブ | WebAuthn | HumanAuthn |
| プリミティブの種類 | 認証 | 認証 + 暗号化 |
| 実装 | PassKeys | smartENROLL smartACCESS Access Control |
| 消費者向け製品 | Passkeys を基盤とする製品（Apple、Google、Microsoft との連携） | Verifik の実装を基盤とする製品 |

---

## WebAuthn と HumanAuthn の違い

### WebAuthn

-   ユーザーは**秘密鍵が格納されたデバイス**を所有していることを証明します
-   生体認証／PIN でデバイスの認証器を解除
-   署名により真正性を証明
-   デバイス中心の信頼、またはハードウェア RoT（信頼の基点）

### HumanAuthn

-   ユーザーは**生体のライブ存在 = 鍵の再構築**を証明
-   生体情報 + 保存されたランダム値から**一時的な鍵**を再構築
-   復号の成功により真正性を証明
-   人間中心の信頼、または生体 RoT（信頼の基点）

---

## コントラクトアーキテクチャの比較

      WebAuthn contract
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>

    <h3 className="feature-item__title">Private Encryption</h3>
    We use elliptic curve cryptography to encrypt metadata without storing facial biometric features.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8 14s-4 2-4 6h16c0-4-4-6-4-6"/><circle cx="10" cy="7.5" r="0.5" fill="#4338f5"/><circle cx="14" cy="7.5" r="0.5" fill="#4338f5"/><path d="M10 10.5c.5.5 1.5 1 2 1s1.5-.5 2-1"/></svg>

    <h3 className="feature-item__title">Facial authentication</h3>
    HumanAuthn authenticates the user without storing biometric data.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="7" width="22" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="#4338f5"/></svg>

    <h3 className="feature-item__title">Offline/Online Functionality</h3>
    HumanAuthn works with or without internet connection, providing flexibility and security.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><circle cx="12" cy="13" r="2"/><path d="M12 11v-1"/><path d="M12 17v-2"/></svg>

    <h3 className="feature-item__title">Decentralized</h3>
    HumanAuthn works P2P, allowing distributed verification without relying on central servers.

---

## 特性

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibility</h3>
    Biometric data cannot be reconstructed from stored information. No template, no biometric database risk.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Unlinkability</h3>
    Authentication events cannot be correlated across services. Each interaction generates fresh cryptographic material.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renewability (Revocability)</h3>
    Compromised randomness? Generate new randomness. Your biometric identity remains intact.

静的な秘密鍵と異なり、HumanAuthn は一時鍵を生成します

---

## 仕組み

### 暗号化フェーズ

登録フェーズとも呼ばれる暗号化では、HumanAuthn はユーザーからライブの生体サンプルを受け取り、生体特徴、鍵、特徴ベクトルを含まない高エントロピーのランダムデータを独立して生成します。このランダムなエントロピーは保存されます。HumanAuthn は、生体サンプルと保存されたエントロピーから一時的な暗号鍵素材を導出し、本人情報のメタデータを暗号化して、HumanID と呼ぶ検証可能クレデンシャル（VC）を生成します。HumanID は多くの場合 QR コードとしてエンコードされます。一時的な鍵はすべて、HumanID の作成後すぐに破棄されます。

**概要:**

-   生体サンプル（顔画像）を取得。ライブネス検出は任意
-   一時鍵の生成
-   HumanID（検証可能クレデンシャル）の生成
-   HumanID をクラウド／IPFS に保存
-   今後の検証のために HumanID トークンを返す

### 復号

認証フェーズとも呼ばれる復号では、HumanAuthn はアクセスを求める個人からライブの生体サンプルを受け取ります。システムは、その生体情報と保存されたランダムなエントロピーを組み合わせ、一時的な暗号鍵素材を再構築します。生体サンプルが登録された本人のものであれば、正しい鍵が再構築されて HumanID が復号され、許可されたメタデータが開示されます。復号の成功そのものが認証となります。生体サンプルが一致しない場合は、鍵の再構築に失敗し、復号できません。

**概要:**

-   HumanID トークンを生体情報（顔画像）とともに提示
-   HumanAuthn が一時鍵を再構築
-   検証結果と任意のメタデータを返す

### プレビュー

プレビューフェーズでは、ユーザーや開発者を含む誰でも、HumanID（検証可能クレデンシャル）の公開情報を閲覧できます。公開情報とは、開発者が設定し、一般に公開された機微ではない情報のことです。

**概要:**

-   完全な検証を行わずに HumanID の内容を確認
-   公開データと設定内容の表示
-   生体検証は不要

---

## HumanID

HumanAuthn の基本となる ID 機能。

このセクションでは、HumanID の作成／検証における主な構成要素と特徴を詳しく説明します。

-   **HumanAuthn** - 本人のライブな生体情報を用いる認証・暗号化プリミティブ。
-   **HumanData** - HumanAuthn によって生成・暗号化された生のバイトデータ。データベース、NFC カード、HumanID-QR コードに保存できます。復号時には、HumanID 所有者の顔を使って、HumanData に含まれる非公開メタデータのロックを解除します。
-   **HumanID-QR** - HumanData、公開メタデータ、非公開メタデータを含む QR コード形式で、HumanID を持ち運べるようにしたもの。
-   **暗号化と復号**。HumanAuthn は、生のバイトデータ（非公開メタデータ）を HumanData に暗号化し、HumanID 所有者本人のライブな生体情報によって復号して内容を開示できる唯一のソフトウェアです。

---

## ユースケース

### **デジタル ID**

-   安全なログインシステム
-   サービス利用時の本人確認
-   KYC（Know Your Customer）コンプライアンス

### **アクセス制御**

-   物理的・デジタルなアクセス管理
-   イベント参加の確認
-   安全な文書アクセス

### **金融サービス**

-   銀行での認証
-   支払いの確認
-   不正防止

### **医療**

-   患者の本人確認
-   医療記録へのアクセス
-   処方箋の確認

---

## はじめに

HumanAuthn の利用を始めるには:

1. **HumanID を作成する**: `/encrypt` エンドポイントで最初の HumanID を生成します
2. **本人確認を行う**: `/decrypt` エンドポイントで、保存済みの HumanID と照合します
3. **内容をプレビューする**: `/preview` エンドポイントで HumanID のメタデータを確認します
4. **QR コード連携**: `/encrypt-qr-code` で HumanID の QR を生成します

---

## 技術要件

-   **認証**: 有効な API トークンが必要
-   **画像形式**: Base64 でエンコードした画像
-   **対応プラットフォーム**: デスクトップ、iOS、Android
-   **ライブネス検出**: 任意ですが、セキュリティのため推奨
-   **パスワード保護**: 任意で追加できるセキュリティ層

## 次のステップ

各エンドポイントを参照し、アプリケーションに HumanAuthn を実装する方法を確認してください。

-   [HumanID の暗号化](/verifik-ja/biometrics/humanID-encrypt)
-   [HumanID QR コードの暗号化](/verifik-ja/biometrics/humanID-encrypt-qr-code)
-   [HumanID の復号](/verifik-ja/biometrics/humanID-decrypt)
-   [HumanID のプレビュー](/verifik-ja/biometrics/humanID-preview)
