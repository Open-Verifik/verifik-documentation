# ペルー — 車両情報

> GET /v3/pe/vehiculo/placa でナンバープレートからペルー車両の詳細と、利用可能な場合の技術仕様データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/peruvian-vehicle/

ペルー車両情報サービスは、ナンバープレート（**`plate`**）に対する登録車両詳細を返します：メーカー、モデル、年式、エンジン・シャシー識別子、ステータス、利用可能な場合の所有者、任意の技術仕様フィールド。

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

**`plate`**（スペースや句点なし）でペルー車両を照会します。応答には、利用可能な場合に `brand`、`model`、`year`、`engineSerial`、`chasisSerial`、`vin`、`serial`、`color`、`status`、`owners`、`technicalSheet`（`engine`、`performance`、`dimensions`）が含まれることがあります。**検証**、**保険**、**フリート**、**コンプライアンス**に利用できます。

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name    | Type   | Required | Description | Example |
| ------- | ------ | -------- | ----------- | ------- |
| `plate` | string | **Yes**  | 照会するナンバープレート（スペースや句点なし）。 | `ABC123` |

### Request

#### Node.js

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/pe/vehiculo/placa', {
  params: { plate: 'ABC123' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v3/pe/vehiculo/placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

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
        "doors": "5",
        "occupants": "7"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "July 17, 2026 3:00 PM",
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

### Notes

- 一致する技術データがない場合、`technicalSheet` は `null` または部分的にしか埋まらないことがあります。
- `ABC10001`–`ABC10010` などのサンドボックスプレートは安定したデモプロファイルを返します。
