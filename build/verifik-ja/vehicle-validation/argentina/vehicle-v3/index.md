# 🇦🇷 アルゼンチン — 車両 v3

> ナンバープレートでアルゼンチン車両の詳細（識別子、アクティブ保険の状態、技術シートデータなど）を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/argentina/vehicle-v3/

### Endpoint

```
GET https://api.verifik.co/v3/ar/vehicle
```

このエンドポイントでナンバープレートからアルゼンチン車両の詳細を取得します。レスポンスにはエンジン番号、シャシー、ブランド、モデル、年式、色、車両タイプ、アクティブ保険の状態、技術シートフィールド（利用可能な場合）が含まれます。

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| 名前 | 型 | 必須 | 説明 |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | メルコスール形式 `AA-123-BB`（`AA123BB` として送信。スペース・句読点なし）。 |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/ar/vehicle', {
  params: { plate: 'AA123BB' },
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

url = "https://api.verifik.co/v3/ar/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chassis": "AR10000001CH",
    "color": "BLANCO",
    "engineNumber": "AR10000001M",
    "isActivePolicyFound": false,
    "model": "COROLLA 2020",
    "modelGroup": "COROLLA",
    "plate": "AA123BB",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.6L",
        "fuel": "NAFTA",
        "powerHp": "110"
      },
      "performance": {
        "cityConsumption": "10 km/L",
        "highwayConsumption": "14 km/L"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5"
      }
    },
    "type": "AUTOMOVIL",
    "year": "2020"
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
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

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### レスポンスフィールド

| フィールド | 型 | 説明 |
| ----- | ---- | ----------- |
| `plate` | string | 正規化されたナンバープレート。 |
| `engineNumber` | string \| null | 利用可能な場合のエンジン番号。 |
| `chassis` | string \| null | 利用可能な場合のシャシー識別子。 |
| `year` | string \| null | 車両年式。 |
| `brand` | string \| null | 車両ブランド。 |
| `modelGroup` | string \| null | モデルファミリー。 |
| `model` | string \| null | モデル/バージョンラベル。 |
| `color` | string \| null | 登録色。 |
| `type` | string \| null | 車両ユニットタイプ。 |
| `isActivePolicyFound` | boolean | アクティブ保険が見つかったかどうか。 |
| `technicalSheet` | object \| null | 利用可能な場合の技術シートデータ。 |

### Notes

- 一致する技術データがない場合、`technicalSheet` は `null` または部分的にのみ入力されることがあります。
- サービスは照会前にプレートの大文字小文字を正規化します。
