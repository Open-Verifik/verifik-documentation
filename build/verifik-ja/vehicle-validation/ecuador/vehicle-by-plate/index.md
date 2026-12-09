# 🇪🇨 エクアドル — 車両検証

> GET /v3/ec/vehiculo/placa でナンバープレートからエクアドル登録車両の詳細と、利用可能な場合の技術仕様データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/ecuador/vehicle-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

plate（スペースや句点なし）でエクアドル車両を照会します。応答には、利用可能な場合に brand、model、year、vin、engineNumber、vehicleClass、vehicleType、color、serviceType、revision、technicalSheet（engine、performance、dimensions）が含まれることがあります。検証、保険、フリート、コンプライアンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するナンバープレート（スペースや句点なし）。 Example: `PBB3239`. |

### Example Query

```json
{
  "plate": "PBB3239"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "CHEVROLET",
    "color": "BLANCO",
    "engineNumber": "ENG10000001",
    "manufactureCountry": "ECUADOR",
    "model": "ONIX LTZ",
    "plate": "PBB3239",
    "previousPlate": null,
    "revision": {
      "registrationFrom": "01-01-2023",
      "registrationUntil": "01-01-2028",
      "lastInspectionYear": "2024",
      "lastInspectionFrom": "01-06-2024",
      "lastInspectionTo": null,
      "inspections": []
    },
    "serviceType": "USO PARTICULAR",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.4L",
        "fuel": "Petrol (Gasoline)",
        "powerHp": "98 Hp"
      },
      "performance": {
        "cityConsumption": "8.5 l/100 km",
        "highwayConsumption": "6.2 l/100 km"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5",
        "length": "4500 mm"
      }
    },
    "vehicleClass": "AUTOMOVIL",
    "vehicleType": "SEDAN",
    "vin": "VIN10000001",
    "year": "2019"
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
  "message": "plate format invalid."
}
```

このサービスは、ナンバープレート（**`plate`**）を指定してエクアドルに登録された車両情報を返します：メーカー、モデル、年式、車種、VIN、エンジン番号、点検メタデータ、および利用可能な場合の技術仕様フィールド。

### Notes

- 一致する技術データがない場合、`technicalSheet` は `null` または部分的にしか埋まらないことがあります。
- `revision` は可用性に応じて `null` または部分的に埋まることがあります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
