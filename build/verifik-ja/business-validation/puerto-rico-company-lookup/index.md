# プエルトリコ — 法人登記照会 (KYB)

> プエルトリコの法人登記照会は、公式の事業者登記で法人を確認します。法人登録番号または納税識別子（Registration Number / Registro）を `documentNumber` として送ってください。KYB の受付、仕入先の調査、取引先の審査に使います。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/puerto-rico-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/pr/company`

documentNumber と任意の documentType で プエルトリコ の公式事業者登記を照会します。成功時のペイロードには法的商号、登記状態、設立日、納税識別子（Registration Number / Registro）、登記上の住所が含まれます。KYB の受付または仕入先調査で使ってください。下の例はこれらの項目です。status の文言を含む実際の値は登記から返ります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 公式の法人登録番号または納税識別子（Registration Number / Registro）。 Example: `123456`. |
| `documentType` | `string` | No | — | 法人書類の種類または登記の接頭辞。例: REGISTRO。公式番号だけを送る場合は省略します。 |

### Example Query

```json
{
  "documentType": "REGISTRO",
  "documentNumber": "123456"
}
```

### Sample Responses

#### 200 (記録あり)

```json
{
  "data": {
    "documentType": "REGISTRO",
    "documentNumber": "123456",
    "businessName": "Example LLC",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "123456",
    "address": {
      "line1": "1 Example Street",
      "locality": "San Juan",
      "postalCode": "00901",
      "country": "Puerto Rico"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (パラメータ不足)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (該当なし)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (未認証)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (レジストリ一時停止)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

**プエルトリコの法人登記照会**は、公式の事業者登記で法人を確認します。法人登録番号または納税識別子（Registration Number / Registro）を `documentNumber` として送ってください。KYB の受付、仕入先の調査、取引先の審査に使います。

`documentNumber` は必須です。`documentType` は任意です。送るときは識別子の種類（例: `REGISTRO`）を指定し、番号が複数ある国を区別します。

## レジストリが返す項目

- 法的商号
- 登記状態
- 設立日
- 納税または登記の識別子
- 登記上の住所

## 用途

- 最初の支払の前に、プエルトリコの仕入先または取引先を受け付けます。
- 契約書や請求書に記載された法的商号と登記状態を確認します。
- KYB ファイルに設立日、納税識別子、登記住所を集めます。

---

## API リファレンス

### 備考

- **識別子の形式.** プエルトリコの登記所が発行した法人登録番号（Registro）を、余分な空白を付けずにそのまま送ってください。
- 法人書類の種類または登記の接頭辞。例: `REGISTRO`。公式番号だけを送る場合は省略します。
- 例の状態ラベルは項目を示す値です。実際の登記は独自の表記を返し、現地語の場合があります。
- このルートのクライアントパラメータは `documentNumber` と、識別子の種類を示す必要があるときの `documentType` です。
- JSON の例は上記の項目の形です。実際の呼び出しは、送った識別子に対する登記記録を返します。

---

## サンドボックス

アカウントがサンドボックスモードのとき、同じパラメータでこのルートを呼び出します。表は各ケースで文書化されている応答です。

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| **登録済みの識別子** | `documentType: "REGISTRO"`, `documentNumber: "123456"` | 情報源に番号がある場合は 200 とともに法的氏名、状態、識別子、住所または本人属性を返します。 |
| **documentNumber なし** | 省略 `documentNumber` | `documentNumber` を省くと 409 `MissingParameter`。 |
| **不明な番号** | `documentNumber: "000000000"` | 登記にその番号の記録がない場合は 404 `NotFound`。 |

bearer トークンがない、または拒否された場合は 401。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pr/company
```

- Query params: `documentNumber`, `documentType`
