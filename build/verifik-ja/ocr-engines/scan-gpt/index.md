# Scan Agent

> POST /v2/ocr/scan-gpt の Scan Agent で文書項目を抽出します。image は必須です。記録の validationMethod は SCAN_AGENT です。
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-gpt/

**Scan Agent** は文書画像から構造化項目を抽出します。**POST** `https://api.verifik.co/v2/ocr/scan-gpt` を呼びます。`image` は必須です。`documentType`、`backImage`、`template` は任意です。この本文に `country` 項目はありません。保存された抽出は `validationMethod` を `SCAN_AGENT` にします。

## 応答に含まれる項目

- 抽出された `documentType`、`documentNumber`、氏名
- `validationMethod` — `SCAN_AGENT`

## 用途

- 1 枚の画像から本人文書を読みます。
- カードに裏面があれば裏面画像を足します。
- レイアウトが分かっていればテンプレートを固定します。

---

## API リファレンス

### Endpoint

```http
POST https://api.verifik.co/v2/ocr/scan-gpt
```

一致には抽出された文書項目と `validationMethod` `SCAN_AGENT` があります。URL は `/v2/ocr/scan-gpt` のままです。

### Headers

| 名前 | 値 | 説明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | リクエスト形式 |
| Accept | `application/json` | レスポンス形式 |
| Authorization | `Bearer <token>` | クライアント JWT |

### Parameters

| 名前 | 型 | 必須 | 例 | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `image` | string | **はい** | `data:image/jpeg;base64,AAAA` | 表面画像の base64 または data URI。必須。 |
| `documentType` | string | いいえ | `CC` | 任意の文書種別。例: `CC`、`DNI`。 |
| `backImage` | string | いいえ | `data:image/jpeg;base64,BBBB` | 任意の裏面画像。 |
| `template` | string | いいえ | `template_id` | 任意のテンプレート id。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/ocr/scan-gpt",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "image": "data:image/jpeg;base64,AAAA",
    "documentType": "CC"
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

url = "https://api.verifik.co/v2/ocr/scan-gpt"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "image": "data:image/jpeg;base64,AAAA",
    "documentType": "CC",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/ocr/scan-gpt" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"image":"data:image/jpeg;base64,AAAA","documentType":"CC"}'
```

---

### Response

#### 200 (レコードあり)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567890",
    "fullName": "MARIA LOPEZ",
    "validationMethod": "SCAN_AGENT"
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
  "message": "\"image\" is required"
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

- `image` は必須です。`documentType`、`backImage`、`template` は任意です。
- 国の項目は送りません。この本文は受けません。
- 記録されるメソッドは `SCAN_AGENT` で、URL は `/v2/ocr/scan-gpt` のままです。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `image` plus `documentType: "CC"` | 抽出項目と validationMethod SCAN_AGENT のある 200。 |
| 必須値が無い | Omit `image` | 409 MissingParameter。 |
| 不明な値 | `image` and `backImage` | 裏面画像も送ると 200。 |

401 when the bearer token is missing or rejected.
