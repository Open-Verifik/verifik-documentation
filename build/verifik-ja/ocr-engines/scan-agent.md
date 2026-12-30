# Scan Agent

> 複数面の書類から構造化データを抽出する SmartScan OCR エージェントのエンドポイント（POST /v2/ocr/scan-agent）。コロンビアの cédula の PDF417 バーコード検証も任意で利用できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-agent/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-agent`

片面または両面の身分証明書に対応する SmartScan の AI 書類抽出エージェント。プロジェクトフローのルールやカスタムテンプレートで構造化フィールドを抽出し、validationMethod を SCAN_AGENT に設定します。コロンビアの cédula の PDF417 バーコードのクロスチェックも任意で実行できます。

- 表面と裏面の撮影
- コロンビアの PDF417 バーコード（任意）
- データ保持ポリシーを適用

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | 書類の表面画像。生の Base64、`data:image/...;base64,...` のデータ URI、または HTTPS URL。 Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | 任意の書類裏面画像（コロンビアの cédula の PDF417 バーコードをデコードする場合は必須）。 Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `documentType` | `string` | No | — | 任意の書類種類のヒント（例: `CC`、`DNI`、`INE`、`PA`）。 |
| `template` | `string` | No | — | 抽出スキーマとフィールドを固定するための、任意の Scan Template の ObjectId（16 進数 24 文字）。 |
| `project` | `string` | No | — | この抽出に関連付ける、任意の Project の ObjectId（16 進数 24 文字）。 |
| `projectFlow` | `string` | No | — | フロー単位の抽出ルールとバーコードルールを提供する、任意の ProjectFlow の ObjectId（16 進数 24 文字）。 |
| `documentValidationId` | `string` | No | — | 抽出結果を紐づける、任意の `DocumentValidation` の ObjectId（16 進数 24 文字）。 |
| `colombianBarcodeValidation` | `boolean` | No | `false` | When `true`, runs Colombian cédula PDF417 barcode anti-fraud validation on `backImage` and attaches results under `OCRExtraction.barcodeValidation`. If omitted, the `projectFlow` setting applies. |
| `barcodeReadAttempts` | `integer` | No | — | `colombianBarcodeValidation` が有効な場合の、バーコードデコードの再試行回数の上限（任意、`1`–`20`）。 |

旧エイリアス `POST /v2/ocr/scan-gpt` は、同じ `SCAN_AGENT` 抽出ファミリーを使用します（`image` は必須、`documentType`、`backImage`、`template` は任意）。新規の連携では `POST /v2/ocr/scan-agent` を使用してください。

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentType": "CC",
  "colombianBarcodeValidation": true
}
```

### Sample Responses

#### 200 OK (with Barcode)

コロンビアの PDF417 バーコードのクロスチェックが確認済みの構造化抽出。

```json
{
  "data": {
    "validationMethod": "SCAN_AGENT",
    "OCRExtraction": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "firstName": "MARIA",
      "lastName": "LOPEZ GARCIA",
      "barcodeValidation": {
        "verdict": "confirmed",
        "attempts": 1,
        "barcode": {
          "documentNumber": "1234567890",
          "primerNombre": "MARIA",
          "segundoNombre": "ELENA",
          "primerApellido": "LOPEZ",
          "segundoApellido": "GARCIA",
          "gender": "F",
          "dateOfBirth": "15/03/1992",
          "bloodType": "O+",
          "fullName": "MARIA ELENA LOPEZ GARCIA"
        },
        "matchScores": {
          "documentNumber": 1,
          "firstName": 0.98,
          "lastName": 0.97
        },
        "disagreements": []
      }
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 3:00 PM"
  },
  "id": "SA12B"
}
```

#### 401 Unauthorized

Bearer トークンがないか無効です。

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

必須フィールドが無効、または不足しています。

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

**Scan Agent** は SmartScan の OCR エントリーポイントで、学習済みのプロジェクトフローや直接の API 連携で、身分証明書から構造化フィールドを抽出するために使われます。[Scan Prompt](/verifik-ja/ocr-engines/scan-prompt)（柔軟なプロンプト）と [Scan Studio](/verifik-ja/ocr-engines/scan-studio)（学習済み v3 モデル）を補完します。

## コロンビアのバーコード検証 {#colombian-barcode-validation}

コロンビアの **CC** フローでは、バーコードのクロスチェックが**自動化された不正防止の盾**として機能します。不正者が表面の文字を改ざんしたカード（氏名や書類番号の変更）を提示した場合、バーコード検証が不一致を自動的に検出し（**`verdict: "mismatch"`**）、登録に手動審査のフラグ（`NEEDS_MANUAL_VERIFICATION`）を付けます。バーコード自体が改ざんまたは破損している場合は、デコードに失敗します（**`verdict: "unreadable"`**）。

バーコード検証は、次のいずれかの場所で有効にできます。

1. **プロジェクトフロー** — Verifik クライアントパネルの SmartScan / SmartEnroll プロジェクトフロー設定で **`colombianBarcodeValidation`** をオンにします。
2. **リクエスト本文** — `POST /v2/ocr/scan-agent` で **`colombianBarcodeValidation: true`** を渡すと、その呼び出しで読み取りを強制します（テストや単発の API 連携に便利です）。

有効で、使用可能な**裏面**画像がある場合、OCR 抽出結果に **`barcodeValidation`** が含まれます。判定とフィールドは単体のバーコード API と同じです（`decoded` / `unreadable`、フローからクロスチェック用の入力が得られる場合は `confirmed` / `mismatch` / `unreadable`）。

単体 API のリファレンス、不正防止ガイド、課金ルール: [コロンビア — Cédula バーコード（PDF417）](/verifik-ja/identity-validation/colombia/colombian-cedula-barcode)

## データ保持

プロジェクトに紐づかないスキャンには、アカウントの[データ保持](/verifik-ja/getting-started/data-retention)ポリシーが適用されます。デフォルトのポリシーは `store` です。

| | 即時レスポンス | 保存されたスキャンレコード |
| --- | --- | --- |
| `url`, `backUrl` | 1 時間後に期限切れとなる `https` リンクです。`data:` URI になることはありません。 | 参照先の画像ファイルは、選択したポリシーで保持される期間のみ残ります。 |
| 抽出されたフィールド | 書類から読み取ったままの完全な値。 | 保存された記録ではマスクされます。消去後に保持される個人フィールドには、末尾の 4 文字だけが残ります。 |

アプリ登録に紐づく SmartEnroll のスキャンには、アカウント、プロジェクト、フローのポリシーが適用されます。より厳しい上位ポリシーを下位の設定で緩めることはできません。ポリシーの変更は新しく作成されたスキャンに適用され、既存の行は作成時に割り当てられた保持設定を維持します。

## 注意事項

- バーコード検証には鮮明な**裏面**画像が必要です。表面のみのアップロードでは、バーコードの処理がスキップされるか **`unreadable`** になります。
- クレジットの使用量は、**SmartScan / smartENROLL** の機能設定（クライアントパネルまたは Postman）に従います。[Smart Scan の概要](/verifik-ja/smart-scan)をご覧ください。
- プロジェクトで有効にすると、ホスト型の書類撮影でもバーコード検証を実行できます。[アプリ登録の書類検証](/verifik-ja/resources/document-validations/create-an-app-registration-document-validation#colombian-cedula-barcode)をご覧ください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/ocr/scan-agent
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 本文パラメータ: `image`、`backImage`、`documentType`、`template`、`project`、`projectFlow`、`documentValidationId`、`colombianBarcodeValidation`、`barcodeReadAttempts`。
