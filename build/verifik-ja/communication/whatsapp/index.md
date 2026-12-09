# WhatsApp メッセージ

> WhatsApp のワンタイムコードを POST します。任意の whatsappTemplate は authentication または flow2 です。
> Canonical docs: https://docs.verifik.co/verifik-ja/communication/whatsapp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/whatsapp`

成功した送信は phoneGateway whatsapp と状態 sent を返します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | 国内番号だけ。 Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | + で始まる国番号。 Example: `+57`. |
| `whatsappTemplate` | `string` | No | — | 任意。authentication（既定）または flow2。 |
| `language` | `string` | No | — | 任意。flow2 のとき flow2_es または flow2_en を選びます。 |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57",
  "whatsappTemplate": "authentication"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "whatsapp",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

#### 500 (情報源が利用不可)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**WhatsApp メッセージ**は GET ではなく **POST** `https://api.verifik.co/v2/communication/whatsapp` です。本文には `phone` と `countryCode` が必要です。経路が `phoneGateway` を `whatsapp` に固定します。任意の `whatsappTemplate` は `authentication`（既定）または `flow2` です。`flow2` では `language` が `flow2_es` または `flow2_en` を選び、任意の `title`（1–15文字）がブランド欄です。

## 応答に含まれる項目

- `phone` と `countryCode`
- `whatsapp` に固定された `phoneGateway`
- `status`

## 用途

- WhatsApp でログインコードを送ります。
- ブランドテンプレートが必要なら flow2 を選びます。
- 既定テンプレートは authentication です。

---

## API リファレンス

### 注意

- この経路は GET ではなく POST です。
- `whatsappTemplate` は任意です。`authentication` または `flow2`。
- 経路が `phoneGateway` を `whatsapp` に固定します。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `phone: "3001234567"`, `countryCode: "+57"` | WhatsApp OTP が送られると 200。 |
| 必須値が無い | Omit `countryCode` | 409 MissingParameter。 |
| 不明な値 | `whatsappTemplate: "flow2"`, `language: "es"` | language が es なら flow2 テンプレートで 200。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/communication/whatsapp
```

- Body params: `phone`, `countryCode`, `whatsappTemplate`, `language`
