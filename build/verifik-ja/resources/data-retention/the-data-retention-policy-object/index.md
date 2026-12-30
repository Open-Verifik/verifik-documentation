# Data Retention Policy オブジェクト

> Data Retention Policy オブジェクトは、メディアの種類ごとの保存期間、モード、削除動作を定義します。

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/the-data-retention-policy-object/
### 概要

Data Retention Policy オブジェクトは、アカウント、プロジェクト、または個々のプロジェクトフローに適用される保存ルールを表します。KYC 画像と個人データを無期限に保持するか、一定期間保存するか、検証後すぐに削除するかを決定します。

### 属性

#### `mode`
**型:** String
**値:** `"store"` | `"ephemeral"` | `"none"`
**既定値:** `"store"`

エンティティの主要な保存モード。最上位で指定すると、すべてのサブタイプのデフォルトモードになります。

#### `types`
**型:** Object
**必須:** はい

メディアごとの詳細な保持ルール。次のサブオブジェクトが含まれます。

- **`types.documentImages`**: 書類の表面と裏面の写真。
- **`types.faceImages`**: 生体認証検証中に撮影された顔写真と自撮り。
- **`types.ocrExtraction`**: 書類から抽出されたテキストデータ。
- **`types.documentLiveness`**: 書類を傾けた写真とライブネスチェックの写真。

各サブオブジェクトには次の項目が含まれます。
* `mode`（String）: `"store"` | `"ephemeral"` | `"none"`
* `retentionHours`（Number または null）: 保存したメディアを保持する時間数。`null` または省略した場合、手動で消去するまで無期限に保持されます。

#### `webhookHoldHours`
**型:** Number
**既定値:** `24`
**最小値:** `24`
**最大値:** `72`

データの削除前に Webhook 通知とその再試行が確実に成功するよう、`ephemeral` または `none` モードのデータを保持しておく猶予時間（時間単位）。

#### `allowManualDelete`
**型:** Boolean
**既定値:** `true`

管理者および承認済みの API クライアントが、個々のレコードに対して手動消去エンドポイントを呼び出せるかどうか。

---

### ポリシーオブジェクトの例

```json
{
  "mode": "store",
  "types": {
    "documentImages": {
      "mode": "store",
      "retentionHours": 720
    },
    "faceImages": {
      "mode": "ephemeral",
      "retentionHours": null
    },
    "ocrExtraction": {
      "mode": "store",
      "retentionHours": null
    },
    "documentLiveness": {
      "mode": "none",
      "retentionHours": null
    }
  },
  "webhookHoldHours": 24,
  "allowManualDelete": true
}
```
