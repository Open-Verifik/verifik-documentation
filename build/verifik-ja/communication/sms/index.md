# SMS メッセージ

> SMS のワンタイムコードを POST します。経路が phoneGateway を sms に固定します。
> Canonical docs: https://docs.verifik.co/verifik-ja/communication/sms/

**SMS メッセージ**は GET ではなく **POST** `https://api.verifik.co/v2/communication/sms` です。本文には `phone` と `+` で始まる `countryCode` が必要です。経路が `phoneGateway` を `sms` に固定するのでその項目は送りません。任意の `title` は 1–15 文字で、`language` が文言を選びます。アカウント所有者のトークンで呼べます。スタッフには Smart Tools の実行権限が必要です。

## 応答に含まれる項目

- `phone` と `countryCode`
- `sms` に固定された `phoneGateway`
- `status`

## 用途

- SMS でログインコードを送ります。
- 国内番号と国番号を使います。
- 経路に SMS ゲートウェイを選ばせます。

---

## API リファレンス

### Endpoint

```http
POST https://api.verifik.co/v2/communication/sms
```

成功した送信は `phoneGateway` `sms` と状態 `sent` を返します。OTP が届いたときに課金されます。

### Headers

| 名前 | 値 | 説明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | リクエスト形式 |
| Accept | `application/json` | レスポンス形式 |
| Authorization | `Bearer <token>` | クライアント JWT |

### Parameters

| 名前 | 型 | 必須 | 例 | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | string | **はい** | `3001234567` | 国内番号だけ。国番号は入れません。 |
| `countryCode` | string | **はい** | `+57` | `+` で始まる国番号。 |
| `title` | string | いいえ | `ACME` | 任意の送信者名 1–15文字。 |
| `language` | string | いいえ | `es` | 任意のテンプレート言語。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/communication/sms",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "phone": "3001234567",
    "countryCode": "+57"
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/communication/sms"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "phone": "3001234567",
    "countryCode": "+57",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/communication/sms" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"phone":"3001234567","countryCode":"+57"}'
```

---

### Response

#### 200 (レコードあり)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "sms",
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

---

### 注意

- この経路は GET ではなく POST です。
- `phone` と `countryCode` は必須です。`countryCode` は `+` で始まります。
- `phoneGateway` は送りません。経路が `sms` に固定します。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `phone: "3001234567"`, `countryCode: "+57"` | SMS OTP が送られると 200。 |
| 必須値が無い | Omit `phone` | 409 MissingParameter。 |
| 不明な値 | `countryCode: "57"` | countryCode が + で始まらないと 409。 |

401 when the bearer token is missing or rejected.
