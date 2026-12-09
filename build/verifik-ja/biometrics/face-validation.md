# 顔検出

> POST /v2/face-recognition/face-validation で顔を検出します。image は必須です。既定は min_score 0.5 と search_mode FAST です。
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/face-validation/

**顔検出**は検出エンジンの別名である `POST /v2/face-recognition/face-validation` です。`image` は必須です。省略するとこの経路が `min_score` を `0.5`、`search_mode` を `FAST` にします。実際のペイロードは `face_count`、`faces`（`score` と `bbox`）、`imageDimensions`、`engine` です。

## 応答に含まれる項目

- `face_count`
- `faces[].score` と `faces[].bbox`
- `imageDimensions` と `engine`

## 用途

- ライブネスの前に顔の数を数えます。
- 主顔の箱を読みます。
- 画像しか無ければ既定の点数とモードを使います。

---

## API リファレンス

### Endpoint

```http
POST https://api.verifik.co/v2/face-recognition/face-validation
```

まず `face_count` を読みます。`faces` の各要素には `score` と `bbox` があります。`imageDimensions` は復号した幅と高さです。`engine` は検出器の名前です。

### Headers

| 名前 | 値 | 説明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | リクエスト形式 |
| Accept | `application/json` | レスポンス形式 |
| Authorization | `Bearer <token>` | クライアント JWT |

### Parameters

| 名前 | 型 | 必須 | 例 | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `image` | string | **はい** | `data:image/jpeg;base64,AAAA` | base64 または data URI の顔画像。必須。 |
| `min_score` | number | いいえ | `0.5` | 任意。この経路は既定で `0.5` を入れます。 |
| `search_mode` | string | いいえ | `FAST` | 任意。この経路は既定で `FAST` を入れます。もう一つの値は `ACCURATE` です。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/face-recognition/face-validation",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "image": "data:image/jpeg;base64,AAAA"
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

url = "https://api.verifik.co/v2/face-recognition/face-validation"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "image": "data:image/jpeg;base64,AAAA",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/face-recognition/face-validation" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"image":"data:image/jpeg;base64,AAAA"}'
```

---

### Response

#### 200 (レコードあり)

```json
{
  "data": {
    "face_count": 1,
    "faces": [
      {
        "score": 0.97,
        "bbox": [
          80,
          60,
          280,
          320
        ]
      }
    ],
    "imageDimensions": {
      "width": 640,
      "height": 480
    },
    "engine": "insightface"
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

- 必須は `image` だけです。
- 省いた `min_score` は `0.5`、省いた `search_mode` は `FAST` になります。
- 応答は別のランドマークではなく `bbox` を使います。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `image` only | face_count、faces、imageDimensions、engine のある 200。 |
| 必須値が無い | Omit `image` | 409 MissingParameter。 |
| 不明な値 | `min_score: 0.8`, `search_mode: "ACCURATE"` | 送った点数とモードで 200。 |

401 when the bearer token is missing or rejected.
