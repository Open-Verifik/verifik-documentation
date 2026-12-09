# スペイン

> Verifik 経由でナンバープレート（matrícula）によりスペインの車両登録データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/spain/

## API リファレンス

### エンドポイント

```
https://api.verifik.co/v2/es/vehicle
```

スペインのナンバープレートに対する車両情報を返します。該当する場合、メーカー、モデル、年式、車両種別などのフィールドが含まれます。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前    | 型     | 必須 | 説明                                 |
| ------- | ------ | ---- | ------------------------------------ |
| `plate` | string | はい | 照会するナンバープレート（スペース不可）。 |

### リクエスト

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/es/vehicle",
  params: { plate: "5684CCD" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/es/vehicle?plate=5684CCD" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

### レスポンス

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "plate format invalid."
}
```

## ユースケース

- **保険と引受**: ナンバープレートから車両属性を確認します。
- **マーケットプレイスと物流**: フリートや出品中の車両を検証します。
- **コンプライアンス**: スペインで登録された車両に紐づくチェックを支援します。
