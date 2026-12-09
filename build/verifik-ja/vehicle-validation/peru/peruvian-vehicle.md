# ペルー — 車両情報

> GET /v3/pe/vehiculo/placa でナンバープレートからペルー車両の詳細と、利用可能な場合の技術仕様データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/peruvian-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

plate（スペースや句点なし）でペルー車両を照会します。応答には、利用可能な場合に brand、model、year、engineSerial、chasisSerial、vin、serial、color、status、owners、technicalSheet（engine、performance、dimensions）が含まれることがあります。検証、保険、フリート、コンプライアンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するナンバープレート（スペースや句点なし）。 Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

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
    "owners": [
      "SANDBOX OWNER"
    ],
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

ペルー車両情報サービスは、ナンバープレート（**`plate`**）に対する登録車両詳細を返します：メーカー、モデル、年式、エンジン・シャシー識別子、ステータス、利用可能な場合の所有者、任意の技術仕様フィールド。

### Notes

- 一致する技術データがない場合、`technicalSheet` は `null` または部分的にしか埋まらないことがあります。
- `ABC10001`–`ABC10010` などのサンドボックスプレートは安定したデモプロファイルを返します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Query params: `plate`
