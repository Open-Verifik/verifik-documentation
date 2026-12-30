# コロンビア — Cédula のバーコード（PDF417）

> POST /v2/co/cedula/barcode で、コロンビアの cédula の裏面画像から PDF417 バーコードを読み取り、必要に応じて照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity-validation/colombia/colombian-cedula-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/co/cedula/barcode`

アプリのホストでも同じパスを使用します: POST https://verifik.app/v2/co/cedula/barcode。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `backImage` | `string` | Yes | — | cédula 裏面の base64（data: 接頭辞の有無は任意）、または画像の公開 HTTPS URL。バーコードがはっきり見え、ピントが合っている必要があります。 Example: `https://example.com/sample-cedula-back.jpg`. |
| `documentType` | `string` | No | `s` | 書類の種類。デフォルトは CC です。 |
| `documentNumber` | `string` | No | — | 照合: バーコードのデータと比較する NUIP／書類番号。 |
| `firstName` | `string` | No | — | 照合: 比較する名。 |
| `lastName` | `string` | No | — | 照合: 比較する姓。 |
| `gender` | `string` | No | — | 照合: 比較する性別コードまたはラベル。 |
| `dateOfBirth` | `string` | No | — | 照合: 比較する生年月日（その人物について保存しているものと同じ形式を使用。例: DD/MM/YYYY）。 |
| `bloodType` | `string` | No | — | 照合: 比較する血液型。 |
| `crossCheck` | `object` | No | — | 最上位の照合フィールドの代わりに使用できます。キーは同じです: documentNumber、firstName、lastName、gender、dateOfBirth、bloodType。両方を送信した場合は API が統合し、本文で明示的に指定したフィールドが優先されます。 |
| `barcodeReadAttempts` | `number` | No | `retry` | 画像の読み取りが難しい場合（反射、ぼけ）の、内部読み取り試行回数の上限（任意）。省略すると、サービスのデフォルトの再試行回数が使われます。 |

### Example Request Body

```json
{
  "backImage": "https://example.com/sample-cedula-back.jpg",
  "documentType": "CC",
  "crossCheck": {
    "documentNumber": "1234567890",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "gender": "F",
    "dateOfBirth": "15/03/1992",
    "bloodType": "O+"
  }
}
```

### Sample Responses

#### 200 (decoded)

```json
{
  "data": {
    "verdict": "decoded",
    "attempts": 1,
    "decoded": {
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
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:30 PM"
  },
  "id": "BC9A2"
}
```

#### 200 (cross-check confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "attempts": 2,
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
      "lastName": 0.97,
      "gender": 1,
      "dateOfBirth": 1,
      "bloodType": 1
    },
    "disagreements": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:31 PM"
  },
  "id": "BC9A3"
}
```

#### 200 (cross-check mismatch)

```json
{
  "data": {
    "verdict": "mismatch",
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
      "lastName": 0.42
    },
    "disagreements": [
      "lastName"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:32 PM"
  },
  "id": "BC9A4"
}
```

#### 200 (unreadable)

```json
{
  "data": {
    "verdict": "unreadable",
    "attempts": 3,
    "reason": "Barcode could not be read from the supplied image."
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:33 PM"
  },
  "id": "BC9A5"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "backImage is required"
}
```

コロンビアの *cédula de ciudadanía*（CC）の**裏面**に印刷された **PDF417 バーコード**を読み取ります。カード裏面の画像がすでにあり、バーコードから機械可読の本人情報フィールドを取得したい場合に使用します。別の方法（OCR、ユーザー入力、以前の `/v2/co/cedula` 照会）で収集した値とのあいまい一致も任意で行えます。

これは Registraduría や Procuraduría の本人情報照会では**ありません**。書類番号から公式の氏名を取得するには、[コロンビア国民](/verifik-ja/identity/colombia)（`GET/POST /v2/co/cedula`）を使用してください。SmartScan フロー内でのバーコード検証については、[Scan Agent — コロンビアのバーコード](/verifik-ja/ocr-engines/scan-agent#colombian-barcode-validation)をご覧ください。

:::important 不正防止と書類改ざんの検出
このエンドポイントは、**重要な不正防止の仕組み**として特別に設計されています。実際の不正では、犯人は cédula 表面の印刷文字や写真を改ざんすることが多いものの、裏面の独自の 2D PDF417 バーコードを偽造することはできません。バーコードを表面の OCR と照合すると、物理的な改ざんがすぐに明らかになります（**`verdict: "mismatch"`**）。さらに、バーコード自体を改ざんしたり汚したりすると、Reed-Solomon 誤り訂正コードワードが壊れ、読み取りが完全に失敗します（**`verdict: "unreadable"`**）。

## 不正防止: 改ざんされた Cédula を検出する仕組み

コロンビアの身分証詐欺では、有効な 2D バーコードを一から偽造することはまれです。多くの場合、犯人は画像編集ソフトや物理的な加工により、盗難または合成されたカードの表面にある印刷文字や写真を改ざんします（書類番号の変更や所持者名の差し替えなど）。

### 2 つの主な攻撃手法と、それが失敗する理由

1. **表面の改ざん（氏名または NUIP の変更）**
   - 詐欺犯が表面の文字を改ざんしても、裏面の **PDF417 バーコードは変更されないまま**で、*Registraduría Nacional del Estado Civil* がエンコードした正規の国民データを保持しています。
   - `crossCheck` で表面の OCR 値を指定する（または SmartScan / SmartEnroll でバーコード検証を有効にする）と、Verifik は表面の値を、読み取ったバーコードと照合します。
   - 不一致が 1 つでもあると **`verdict: "mismatch"`** となり、改ざんされたフィールドが **`disagreements`** に正確に示されます（例: `["documentNumber", "firstName"]`）。SmartEnroll とホスト型登録フローでは、自動オンボーディングが自動的に停止し、記録に手動確認のフラグ（`NEEDS_MANUAL_VERIFICATION`）が付きます。

2. **バーコードの改ざんまたは合成バーコードの挿入**
   - 不正者が身元を隠したり偽造した表面に合わせたりするために、バーコードのマトリクスを物理的に改変する、汚す、つなぎ合わせるなどすると、**PDF417 の Reed-Solomon 誤り訂正**コードワードが失敗します。
   - デコードエンジンはシンボルを復元できず、**`verdict: "unreadable"`** と `reason: "barcode_not_detected"` を返します。
   - 不正者が任意のバーコードを生成しようとしても、Verifik のパーサーが Registraduría の公式バイト構造を検証します。無効な形式は拒否されるか、表面のフィールドとの照合で `mismatch` になります。

> **TIP: 不正防止のベストプラクティス**
自動オンボーディングと KYC リスク評価では、必ずコロンビアの Cédula の**表面**と**裏面**の両方の画像を取得してください。`verdict: "mismatch"` の結果は、改ざん・偽造・不正な書類であることを示す明確な兆候として扱ってください。

### 課金

- **HTTP 200** のレスポンスは、`data.verdict` が **`unreadable`** の場合も含めて**課金されます**（課金対象のバーコード読み取りを試行したため）。
- **HTTP 409** の検証エラー（`backImage` の不足、無効なペイロードなど）は、[請求およびクレジット消費ポリシー](/verifik-ja/legal/billing-policy)に従い、課金**されません**。
- クレジット数は、**設定された機能別料金**によって異なります（クライアントパネル、Postman コレクション、またはアカウント担当者でご確認ください）。このページには固定価格を記載していません。

### 注意事項

- PDF417 バーコード全体が写った**裏面**の画像を使用してください。表面のみの画像では **`unreadable`** が返されます。
- `backImage` は、他の Verifik ビジョン系エンドポイント（例: [顔検出](/verifik-biometrics-apis/liveness/face-detection)）と同じ **base64** または **HTTPS URL** 形式に対応しています。
- クロスチェックは、指定された値をバーコードのペイロードと比較するものです。お客様に代わって `/v2/co/cedula` や Registraduría を呼び出すことは**ありません**。
- 関連: [コロンビアの身分証明書ガイド](/verifik-ja/identity-validation/colombia/colombia-identity-documents-guide) · [SmartScan Scan Agent](/verifik-ja/ocr-engines/scan-agent) · [アプリ登録の書類検証](/verifik-ja/resources/document-validations/create-an-app-registration-document-validation)

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/co/cedula/barcode
```

- 本文パラメータ: `backImage`、`documentType`、`documentNumber`、`firstName`、`lastName`、`gender`、`dateOfBirth`、`bloodType`、`crossCheck`、`barcodeReadAttempts`
