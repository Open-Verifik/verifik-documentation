# ペルー — 車両情報 (v3)

> GET /v3/pe/vehiculo/placa によりナンバープレートからペルーの車両情報および技術諸元データ（technicalSheet）を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/vehicle-v3/

### エンドポイント

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

ペルー車両情報 v3 サービスは、ナンバープレート（**`plate`**）に基づき登録車両詳細および技術諸元 `technicalSheet`（`engine`、`performance`、全長・全幅・全高・ホイールベース・車両重量・燃料タンク・ドア数・乗車定員を含む `dimensions`）を返します。

### ヘッダー (Headers)

| 名前          | 値                 |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメータ

| 名前    | 型     | 必須     | 説明                                                   | 例       |
| ------- | ------ | -------- | ------------------------------------------------------ | -------- |
| `plate` | string | **はい** | スペースやピリオドを含まない車両ナンバープレート。     | `ABC123` |

### リクエスト (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/pe/vehiculo/placa', {
  params: { plate: 'ABC123' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <あなたのトークン>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <あなたのトークン>"}
conn.request("GET", "/v3/pe/vehiculo/placa?plate=ABC123", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### レスポンス (Response)

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": ["SANDBOX OWNER"],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "length": "4630 mm",
        "width": "1780 mm",
        "height": "1435 mm",
        "wheelbase": "2700 mm",
        "curbWeight": "1280 kg",
        "fuelTank": "50 l",
        "doors": "4",
        "occupants": "5"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing plate\n"
}
```

### 備考

- 一致する技術データがない場合、`technicalSheet`（`dimensions`：`length`、`width`、`height`、`wheelbase`、`curbWeight`、`fuelTank`、`doors`、`occupants`）は `null` または部分的に返却されることがあります。
- **サンドボックスモード**では、`ABC10001`–`ABC10010` などのナンバーで安定したデモプロフィールが返されます。
