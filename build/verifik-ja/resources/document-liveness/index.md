# 書類ライブネス

> 書類の提示型攻撃検知（PAD）と改ざん分析をリアルタイムで行います。画面の再撮影、印刷コピー、顔写真の差し替え、デジタル編集を 1 回の API 呼び出しで検知します。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/document-liveness/

**書類ライブネスは、送信された身分証画像が、改変されていない本物の書類を撮影したものであることを検証します**。画面を撮影した写真、コピーや印刷物、顔写真を貼り付けたカード、デジタル編集されたテンプレートではないことを確かめます。

1 回の `POST /v2/document-liveness` リクエストで、**4 つの独立したなりすまし防止パイプライン**を自由に組み合わせ、それぞれの感度（`SOFT`、`REGULAR`、`HARD`）を調整し、較正済みの `0–1` の確率と信頼度スコアを受け取れます。構造化された AI **フォレンジック分析**レポート（`includeForensicReport: true`）も、追加料金なしで任意に付けられます。

    **最初のチェックを実行してみませんか？**
    base64 画像または許可リストに登録された URL を 1 つ、<code>POST /v2/document-liveness</code> に送信してください。Verifik MCP でスキーマを安全に確認することもできます。

  [チェックを作成する →](/verifik-ja/resources/create-a-document-liveness)

## 書類ライブネスが検知するもの

各リクエストでは、送信された書類画像を 1～4 つの独立した検知パイプラインで評価します。お支払いは**有効にしたパイプラインの分だけ**です。

| パイプライン | パラメータ | 攻撃手法 | 検知器が調べる内容 |
| :--- | :--- | :--- | :--- |
| **画面の再撮影** | `validateScreenReplay` | スマートフォン、タブレット、ノートパソコン、モニターに表示した書類を撮影する | モアレ干渉縞、RGB サブピクセルの格子、LCD/OLED のバックライトの光、画面のリフレッシュによる縞、モニターのベゼル、ディスプレイ表面の反射 |
| **印刷コピー** | `validatePrintedCopy` | 原本のカードの代わりに、カラー／白黒コピーや家庭で印刷した複製を提示する | 網点パターン、紙の繊維の質感、インクジェット／トナーの縞、ラミネート加工のない平坦な表面の反射特性、カードの厚みや縁の欠如、スキャン由来のノイズ |
| **顔写真の差し替え** | `validatePortraitSubstitution` | 本物の身分証の顔写真を、物理的に貼り付ける、重ねる、またはデジタルで差し替える | 顔写真の枠の周囲の継ぎ目、顔と背景のノイズ／解像度／圧縮の不一致、写真の境界で途切れた透かしやホログラム、光の向きの不一致 |
| **デジタル改ざん** | `validateDigitalManipulation` | テキスト欄（氏名、生年月日、ID 番号、有効期限）を編集する、または合成の身分証テンプレートを生成する | フォント／字間／ベースラインの不整合、コピー＆移動や複製によるにじみ、改変された文字の背後の不自然なぼかし、位置のずれ、改ざんされたセキュリティ背景 |

> **TIP: 1 枚の画像で複数の攻撃を検査**
有効なすべてのパイプラインは、送信された 1 枚の画像に対して**約 0.5～1.5 秒**でまとめて実行されます（`includeForensicReport: true` を指定した場合は**約 5～6.5 秒**）。動画の録画やユーザーによる能動的な操作は不要です。

## エンドツーエンドの KYC パイプラインでの位置づけ

書類ライブネスは、政府データベースへの照会や手動のコンプライアンス審査といった後続の処理にクレジットを費やす**前に**、偽造された書類や再撮影された書類を食い止めます。

```text
  [1. Capture ID Photo]
            │
            ▼
  [2. Document Liveness] ──► Rejects screen replays, printouts, swapped portraits & edits
            │                (optional Forensic Analysis for REVIEW / audit queues)
            ▼
  [3. SmartScan / OCR]   ──► Extracts structured fields (name, ID number, DOB, MRZ)
            │
            ▼
  [4. Face Liveness &    ──► Confirms live selfie (iBeta Level 2) matches ID portrait
      1:1 Comparison]
            │
            ▼
  [5. SmartCheck / Gov   ──► Validates extracted identity against official registries
      Registry Lookup]
```

- 真正性の確認後に **[SmartScan](/verifik-ja/smart-scan)** と組み合わせて構造化 OCR 抽出を行えます。また、`POST /v2/document-liveness` に `documentValidationId` を渡すことで、保存済みの SmartScan レコードに対して書類ライブネスを直接再実行することもできます（`DocumentValidation.documentLiveness` が紐付け・更新され、単独の `document_liveness_completed` / `document_liveness_failed` Webhook が送信される場合があります）。
- **[顔ライブネス](/verifik-ja/biometrics/liveness)**や**[顔比較](/verifik-ja/biometrics/compare-with-liveness)**と組み合わせて、身分証を持っている人物が本物の書類の顔写真と一致することを証明できます。
- または、**[SmartEnroll](/verifik-ja/smartenroll)** で一連の流れをそのまま実行できます。SmartEnroll のステップ 2 で `projectFlow.documents.documentLiveness.enabled` を有効にすると、次のようになります。
  - 不合格のチェックでは、HTTP `409 document_liveness_failed` を返す**前に**、**`onboarding_document_liveness_failed`** Webhook（フォレンジックの要約付き）が送信されます。
  - 合格したチェックでは、値が設定された **`documentLiveness`** の要約が、`DocumentValidation` レコードと `onboarding_document_validation_created` Webhook のペイロードに付加されます。

## 詳細ガイド

    - [スコア、キャリブレーション、フォレンジック分析](/verifik-ja/resources/document-liveness/scoring-and-forensics): 0～1 のライブネス確率、SOFT/REGULAR/HARD のしきい値、decisionConfidence、任意の forensicAnalysis レポートについて説明します。

    - [撮影、料金、サンドボックス、信頼性](/verifik-ja/resources/document-liveness/capture-pricing-and-reliability): 画像の要件（上限 8 MB）、品質に関する警告、プラン別料金（書類 1 件あたり $0.04～$0.24）、サンドボックスモード、25 秒のフェイルファスト保証、データ保持。

## API リファレンス

| エンドポイント | メソッド | 目的 |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | 有効にした 1～4 つのパイプラインで書類ライブネスを実行します（フォレンジックレポートは任意） |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | 保存されている書類ライブネスレコードを 1 件取得します（画像が保存されている場合は署名付き URL 付き） |
| `https://api.verifik.co/v2/document-liveness` | `GET` | お使いのテナントの書類ライブネス検証を、ページ分割とフィルター付きで一覧表示します |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | 書類ライブネスレコードを削除し、保存済みの画像をオブジェクトストレージから消去します |

    - [Document Liveness オブジェクト](/verifik-ja/resources/the-document-liveness-object): スコア、確率、キャリブレーション、品質に関する警告、信頼度、forensicAnalysis についての、フィールドごとの完全なリファレンス。

    - [検証を作成する](/verifik-ja/resources/create-a-document-liveness): cURL、Node.js、Python、PHP、Go の例とエラーコード一覧を参考に、本番またはサンドボックスのライブネスチェックを実行できます。

    - [検証を取得する](/verifik-ja/resources/retrieve-a-document-liveness): 24 文字の ID で個々の検証を取得します。範囲はテナント内に限定され、画像は有効期限付きの署名付き URL で提供されます。

    - [すべての検証を一覧表示する](/verifik-ja/resources/list-all-document-liveness): ページ分割、ステータス／判定のフィルター、任意の関連データ展開を使って、過去の検証を照会します。

    - [検証を削除する](/verifik-ja/resources/delete-a-document-liveness): レコードを完全に削除し、保存済みの書類画像があればプライベートストレージから自動的に削除します。

    - [Verifik MCP で使う](/verifik-ja/ai/mcp): 呼び出す前に、verifik_get_feature で document-liveness の入力項目とアカウント固有のプラン料金を安全に確認できます。

## 実際のレスポンス例

以下は、4 つのパイプラインをすべて有効にし、`includeForensicReport: true` を指定した場合に `POST /v2/document-liveness` が返した、実際の `200 OK` ペイロードの抜粋です。

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document surface exhibits natural physical card texture, consistent typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural paper/polycarbonate specular reflections",
        "Consistent typography and baseline alignment across fields"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```
