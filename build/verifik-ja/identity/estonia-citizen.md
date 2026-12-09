# エストニア — 本人確認と個人事業主の照会 (KYC)

> エストニアの本人確認と個人事業主の照会は、この識別子（REGKOOD）の公式情報源で個人または個人事業主を確認します。その番号を `documentNumber` として送ってください。受付に法的氏名、登録状態、情報源が公開する本人属性が必要なときに使います。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/estonia-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/ee/citizen`

documentNumber で エストニア の公式な本人・個人事業主の情報源を照会します。documentType は識別子の種類（REGKOOD）を選びます。成功時のペイロードには法的氏名、登録状態、送った識別子、情報源が公開する公式の本人属性が含まれます。個人または個人事業主の KYC 受付に使ってください。下の例はこれらの項目です。実際の値は公式情報源から返ります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 個人または個人事業主の公式な本人番号または納税番号（REGKOOD）。 Example: `10000018`. |
| `documentType` | `string` | No | — | 書類種別の識別子。既定値は REGKOOD です。 |

### Example Query

```json
{
  "documentType": "REGKOOD",
  "documentNumber": "10000018"
}
```

### Sample Responses

#### 200 (記録あり)

```json
{
  "data": {
    "documentType": "REGKOOD",
    "documentNumber": "10000018",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Tallinn",
      "postalCode": "10111",
      "country": "Estonia"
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

**エストニアの本人確認と個人事業主の照会**は、この識別子（REGKOOD）の公式情報源で個人または個人事業主を確認します。その番号を `documentNumber` として送ってください。受付に法的氏名、登録状態、情報源が公開する本人属性が必要なときに使います。

`documentNumber` は必須です。`documentType` の既定値は `REGKOOD` です。既定値のままにするなら省略し、明示するなら `REGKOOD` を送ってください。

## レジストリが返す項目

- 個人または個人事業主の法的氏名
- 登録状態
- 照会した識別子
- 情報源が公開する公式の本人属性

## 用途

- 受付のときに エストニアの個人事業主または登録された個人を確認します。
- ファイル上の法的氏名を公式の識別子と突き合わせます。
- 登録状態と、公式情報源が公開する本人属性を保管します。

---

## API リファレンス

### 備考

- **識別子の形式.** 登録コード（registrikood）は 8 桁です。エストニアの VAT 番号は EE に 9 桁を続けたものです。空白を入れず登録コードを送ってください。
- 書類種別の識別子。既定値は `REGKOOD` です。
- 例の状態ラベルは項目を示す値です。実際の登記は独自の表記を返し、現地語の場合があります。
- このルートのクライアントパラメータは `documentNumber` と、識別子の種類を示す必要があるときの `documentType` です。
- JSON の例は上記の項目の形です。実際の呼び出しは、送った識別子に対する登記記録を返します。

---

## サンドボックス

アカウントがサンドボックスモードのとき、同じパラメータでこのルートを呼び出します。表は各ケースで文書化されている応答です。

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| **登録済みの識別子** | `documentType: "REGKOOD"`, `documentNumber: "10000018"` | 情報源に番号がある場合は 200 とともに法的氏名、状態、識別子、住所または本人属性を返します。 |
| **documentNumber なし** | 省略 `documentNumber` | `documentNumber` を省くと 409 `MissingParameter`。 |
| **不明な番号** | `documentNumber: "000000000"` | 登記にその番号の記録がない場合は 404 `NotFound`。 |

bearer トークンがない、または拒否された場合は 401。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ee/citizen
```

- Query params: `documentNumber`, `documentType`
