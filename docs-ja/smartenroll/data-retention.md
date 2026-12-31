---
id: data-retention
title: "データ保持とプライバシー"
sidebar_label: "データ保持とプライバシー"
description: "Verifik で、保存期間の自動管理、個人情報のマスキング、暗号化、GDPR/Habeas Data への準拠を設定します。"
slug: /smartenroll/data-retention
---

import { Shield, Clock, Lock, Trash2, Key, Database, RefreshCw, AlertTriangle } from 'lucide-react';

# データ保持とプライバシー

Verifik は、**GDPR（一般データ保護規則）**、**コロンビアの Ley 1581（Habeas Data）**、**ISO 27001** のデータ最小化基準など、世界のプライバシー規制への準拠を支援するため、設定可能なデータ保持ポリシーと自動消去の仕組みを提供します。

メディアの種類ごとの細かな保持設定により、画像の保存を必要最小限の期間に抑え、個人情報（PII）をマスキングし、抽出した機密データを暗号化し、API または自動ジョブで完全削除を実行できます。

---

## 主な機能

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px', color: '#3b82f6'}} />Granular Retention Modes</h3>
      </div>
      <div className="card__body">
        <p>Choose between <code>store</code>, <code>ephemeral</code>, and <code>none</code> per document type and media category.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Lock size={20} style={{display: 'inline', marginRight: '8px', color: '#10b981'}} />Encrypted OCR & PII Masking</h3>
      </div>
      <div className="card__body">
        <p>Credit-card style masking for dashboard reviews, with AES-256-GCM encryption for automated government matching.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Clock size={20} style={{display: 'inline', marginRight: '8px', color: '#f59e0b'}} />Automated Purge & Redaction</h3>
      </div>
      <div className="card__body">
        <p>Scheduled background workers delete DigitalOcean Spaces objects, unset PII, and record tamper-evident audit logs.</p>
      </div>
    </div>
  </div>
</div>

<div className="row" style={{marginTop: '1.5rem'}}>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Trash2 size={20} style={{display: 'inline', marginRight: '8px', color: '#ef4444'}} />Right to Erasure (GDPR)</h3>
      </div>
      <div className="card__body">
        <p>Dedicated single-record and bulk erasure endpoints permanently delete images and identity fields upon request.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><RefreshCw size={20} style={{display: 'inline', marginRight: '8px', color: '#8b5cf6'}} />Webhook Hold Windows</h3>
      </div>
      <div className="card__body">
        <p>Guaranteed 24h to 72h safety floor to ensure webhook deliveries and retries complete before purging data.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px', color: '#06b6d4'}} />Isolated Spaces Storage</h3>
      </div>
      <div className="card__body">
        <p>All KYC uploads are isolated by client and project IDs under strictly scoped hierarchical keys.</p>
      </div>
    </div>
  </div>
</div>

---

## 保持モード

Verifik は、アカウント、プロジェクト、プロジェクトフローの単位で設定できる 3 つの保存モードに対応しています。

| モード | 動作 | 適した用途 |
| :--- | :--- | :--- |
| **`store`** | 指定した期間（`retentionHours`）、DigitalOcean Spaces にファイルを保存します。`retentionHours` を設定しない場合、ポリシー変更または手動削除まで無期限に保存されます。 | 長期監査、KYC の再検証、規制対象の銀行コンプライアンス。 |
| **`ephemeral`** | 有効なセッション中だけ画像を一時的に保持します。Webhook の配信後、またはセッションが終了状態になった後（Webhook 保留期間を加算）、オブジェクトは消去されます。 | 後段のシステムがファイルを保管する短期の検証。 |
| **`none`** | **ゼロストレージモード**。書類スキャンはメモリ内で処理されます。画像ファイルは DigitalOcean Spaces に恒久保存されず、結果は呼び出し元に同期的に返されます。 | 高いセキュリティ、厳格な GDPR 遵守、データを一切残さない要件。 |

---

## 詳細なメディアタイプ

保持設定はメディアの種類ごとに変更できます。

1. **`documentImages`**: スキャン時に撮影した書類の表面と裏面の写真。
2. **`faceImages`**: 生体登録とライブネス判定で撮影した顔写真とセルフィー。（注: 登録セッション中は、比較が完了するまで一時的な顔画像が保持されます。）
3. **`ocrExtraction`**: 書類から抽出したテキストデータ。
4. **`documentLiveness`**: 書類の実在を確認する写真と傾き分析のフレーム。

---

## OCR のマスキングと AES-256-GCM 暗号化

コンプライアンスと運用上の審査を両立するため、Verifik は 2 層の OCR セキュリティモデルを採用しています。

1. **マスキングなしのルート `documentNumber`**: 最上位の書類番号は、データベースの索引、ユーザーの完全一致検索、監査照合のため平文で保存されます。
2. **マスキング表示（`OCRExtraction`）**: 抽出結果の個人情報（書類番号、氏名、住所など）はクレジットカードのようにマスキングされます（例: `10****2104|RS**DLXD`、`JU*N MI***L`）。Smart-Agent の審査担当者は、個人データ全体を見ることなく書類を識別できます。
3. **AES-256-GCM 暗号化（`encryptedOcr`）**: OCR の生データ全体は、クライアントまたはシステムの `RETENTION_PRIVATE_KEY`、ランダムな 12 バイトの初期化ベクトル（IV）、認証タグを使って暗号化されます。
4. **オンデマンド復号**: `nameValidation` などの検証ステップや政府照会（`colombia_api_identity_lookup`、`getCitizenByCountry`）は、氏名照合のために必要なときだけメモリ内でデータを復号します。
5. **30 日後の消去**: 暗号化された OCR 生データは 30 日後に自動消去され（`retention.encryptedOcrPurgeAfter`）、生の個人情報は完全に破棄されます。マスキング済みの記録は監査履歴として残ります。

---

## Webhook 用保留の最低時間

`ephemeral` または `none` モードの記録には、最低 **24 時間の Webhook 保留期間**が適用されます（最大 72 時間まで設定可能）。 

これにより、次のことが保証されます。
- クライアントの Webhook エンドポイントに一時的に到達できない場合でも、配信が成功するまで再試行（最長約 23 時間）がデータにアクセスできます。
- 最終の Webhook が確認されると、消去のカウントダウンが始まります。

---

## ポリシー継承の階層

ポリシーは階層的に適用され、厳格な安全制限があります。

```
System Defaults ➔ Client Account ➔ Project Override ➔ Project Flow Override
```

> [!IMPORTANT]
> > **コンプライアンスの下限:** 緩いポリシーは、より厳しい上位ポリシーを上書きできません。たとえばアカウントが `none` モードを強制している場合、配下のプロジェクトフローで `store` に緩めることはできません。

---

## 消去権と手動削除

組織は API を使って即時消去を実行できます。

- **画像のみ消去**: `DELETE /v2/document-validations/:id/files` は、請求用に検証スコアとステータスを残したまま Spaces のオブジェクトを削除します。
- **登録者データの消去（GDPR）**: `DELETE /v2/app-registrations/:id/data` は、登録者のすべての画像、セルフィー、個人情報を完全に消去します。
- **一括消去**: `POST /v2/data-retention/erase` は、指定日より前のデータをプロジェクト全体で非同期に消去します。
