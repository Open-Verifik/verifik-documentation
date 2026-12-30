# スコア、キャリブレーション、フォレンジック分析

> 書類ライブネスの確率、SOFT/REGULAR/HARD のしきい値、aggregatedScore、decisionConfidence、任意の AI forensicAnalysis レポートを詳しく解説します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/document-liveness/scoring-and-forensics/

書類ライブネスでは、**較正済みの真正性の確率**を、**判定のしきい値**や**定性的なフォレンジック説明**と切り分けています。これにより、リスク管理チームはユーザーの負担と不正防止のバランスを完全にコントロールできます。

---

## 1. 確率とスコアの意味

有効な各パイプラインは、`0.0000` から `1.0000` までの**ライブネス確率**を出力します。

- **`1.0000`** → そのチェックにおいて、改変のない本物の書類であることを示す強い証拠。
- **`0.0000`** → そのチェックにおいて、提示型攻撃または改ざんを示す強い証拠。
- `rawResponse.pipeline_results[]` では、各パイプラインが `fraud_probability` も返します。これは正確な補数（`1 - liveness_probability`）です。

### 各パイプラインの合否の決まり方

有効な各パイプライン `p` について:

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### 全体の `isLive` と `aggregatedScore` の算出方法

書類ライブネスは、有効なすべてのパイプラインに対して**最弱リンク方式の集約**を使用します。

1. **`aggregatedScore`** は、有効なすべてのパイプラインの `liveness_probability` の**最小値**（`Math.min(...)`）を、小数点以下 4 桁に丸めたものです。
2. **`isLive`** が `true` になるのは、**有効なすべてのパイプラインがそれぞれのキャリブレーションしきい値を満たした場合のみ**です。

> **INFO: 最も弱い項目で集約する理由**
明らかに印刷コピーではなく（`0.97`）、文字のデジタル編集もない（`0.95`）書類でも、iPhone の画面を撮影したもの（`0.14`）であれば不正です。最小値を採用することで、1 つでも不合格のチェックがあれば、合格したチェックとの平均で打ち消されることはありません。

---

## 2. キャリブレーションレベル（`SOFT`、`REGULAR`、`HARD`）

4 つのパイプラインは、それぞれ独立したキャリブレーションパラメータ（`screenReplayCalibration`、`printedCopyCalibration`、`portraitSubstitutionCalibration`、`digitalManipulationCalibration`）を受け付けます。

| キャリブレーション | 最小ライブネススコア（`isLive = true`） | 不正の許容度 | 推奨ユースケース |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | 利便性が高く、誤拒否率が最も低い | コンバージョン重視の一般消費者向けオンボーディング、暗所でノイズの多いモバイルカメラ、境界的なスコアを手動審査するフロー |
| **`REGULAR`** *（既定）* | `>= 0.50` | コンバージョンと不正検出率のバランス | 一般的な KYC、マーケットプレイス、ギグエコノミー、標準的な規制対象のオンボーディング |
| **`HARD`** | `>= 0.70` | 最も厳格な不正防止基準 | 銀行、暗号資産／フィンテックの送金、高額融資、厳格なコンプライアンスプログラム |

### パイプラインごとのキャリブレーションの組み合わせ

すべての攻撃手法に同じしきい値を適用する必要はありません。本番環境では、デジタル改ざんや顔写真の改ざんを厳しくしつつ、撮影条件に左右されやすいチェックはバランス型に保つのが一般的です。

```json
{
  "image": "<base64-or-allowlisted-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: 後方互換のエイリアス**
`screenReplayCalibration`（標準）と旧表記の `sreenReplayCalibration` のどちらも使用できます。両方を送信した場合は `screenReplayCalibration` が優先されます。

---

## 3. 調整済み信頼度（`decisionConfidence`）

真正性の確率に加えて、レスポンスには `decisionConfidence` が含まれます。

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- パイプラインごとの信頼度（`0–1`）は、そのチェックで視覚的な証拠がどれだけ決定的だったかを示します（特徴が明瞭であれば高く、強い手ぶれ、極端な反射、ごく小さい低解像度の切り抜きでは低くなります）。
- `decisionConfidence.overall` は、有効なすべてのパイプラインの信頼度の最小値です。

### 信頼度を活用して死角をなくす

重要度の高いフローでは、ブール値の `isLive` だけに頼らないでください。`isLive`、`aggregatedScore`、`decisionConfidence.overall` を組み合わせて、3 方向の振り分けポリシーを作成します。

| 条件 | 推奨される対応 |
| :--- | :--- |
| `isLive === true` **かつ** `decisionConfidence.overall >= 0.75` **かつ** 重大な警告なし | **自動承認** — OCR／顔照合／登録情報の確認に進みます |
| `isLive === true` **かつ**（`decisionConfidence.overall < 0.75` **または** `aggregatedScore` がしきい値の `+0.10` 以内） | **手動審査または再撮影の依頼** — より鮮明な写真をユーザーに求めるか、審査担当者のキューに回します |
| `isLive === false` **かつ** `aggregatedScore < 0.30` | **自動却下** — 明らかな提示型攻撃または偽造です |
| `isLive === false` **かつ** `aggregatedScore >= 0.30` | **再撮影または審査** — 境界的な却下です。`forensicAnalysis` を確認するか、再撮影を 1 回許可します |

---

## 4. AI フォレンジック分析（任意、`includeForensicReport: true`）

`"includeForensicReport": true` を設定すると、書類が合格または不合格になった*理由*を説明する、審査担当者がそのまま使える構造化された **`forensicAnalysis`** オブジェクトが付加されます。

```json
"forensicAnalysis": {
  "summary": "The submitted image displays a horizontal moire interference grid and specular bezel reflection along the upper edge consistent with photographing a backlit LCD display.",
  "suspiciousRegions": [
    {
      "region": "Upper-right border and display frame",
      "finding": "Visible dark monitor bezel and backlit edge bloom",
      "severity": "HIGH"
    },
    {
      "region": "Central background field",
      "finding": "Repeating diagonal RGB moire grid across light card surfaces",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "LCD subpixel moire grid",
    "Screen bezel visible along upper edge",
    "Uniform planar backlight glare"
  ],
  "recommendation": "REJECT"
}
```

### フォレンジックレポートのフィールド

| フィールド | 型 | 説明 |
| :--- | :--- | :--- |
| `summary` | `string` | 視覚的な証拠を要約した簡潔なフォレンジック説明（カードの機微な個人情報は記載されません） |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | 異常が見られる書類の特定の領域。それぞれに `LOW`、`MEDIUM`、`HIGH` のいずれかが付きます |
| `visualIndicators` | `string[]` | 画像に見られるフォレンジック上の手がかりを短い箇条書きにしたもの |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | パイプラインの判定に沿った、審査担当者向けの推奨対応 |

### 費用、プライバシー、レイテンシ、部分的な失敗時の動作

- **費用**: 追加料金はかかりません。お支払いは有効にしたパイプラインの分です。
- **プライバシー**: 書類画像もフォレンジック用のプロンプトも、サーバー側に一切保持せずに処理されます。
- **レイテンシ**: 標準のチェックは**約 0.5～1.5 秒**で完了します。`includeForensicReport: true` を追加すると 2 つ目の検査ステップが順次実行され、合計レイテンシは**約 5～6.5 秒**になります。
  - モバイル UX で撮影に `< 3s` の厳しいタイムアウトを設けている場合は、撮影中は `includeForensicReport: false` で実行するか、フォレンジックレポートを要求する際にクライアントのタイムアウトを `>= 15s` に設定してください。
- **処理を止めない部分的な失敗**: ライブネス判定が成功し、任意のフォレンジック処理で一時的なエラーが発生した場合（全体の 25 秒の制限時間は超えていない場合）でも、API はすべてのパイプラインのスコアを保持したまま **`200 OK` を返し**、`forensicAnalysis: null` を設定して、`aggregateWarnings` に `"FORENSIC_REPORT_UNAVAILABLE"` を追加します。

---

## 次のステップ

- 本番公開の前に、[撮影ガイドライン、料金、サンドボックス、信頼性](/verifik-ja/resources/document-liveness/capture-pricing-and-reliability)を確認してください。
- フィールドの完全なリファレンスは [Document Liveness オブジェクト](/verifik-ja/resources/the-document-liveness-object)をご覧ください。
- [書類ライブネス検証を作成する](/verifik-ja/resources/create-a-document-liveness)からテストリクエストを送信してください。
