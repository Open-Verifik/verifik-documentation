# メキシコ

> ナンバープレートでメキシコの車両情報を検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/mexico/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/vehiculo/placa`

車両情報サービスは、ナンバープレートに基づいてメキシコの車両に関する詳細情報を提供します。本サービスでは、メーカー、モデル、年式、VIN などの情報を取得できます。GET リクエストの plate クエリパラメーターでナンバープレートを送信すると、該当する場合は登録関連のフィールドを含むレスポンスが返されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | 照会する車両のナンバープレート。 Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "plate": "ABC1234",
    "make": "Nissan",
    "model": "Sentra",
    "year": "2021",
    "engine": "2.0L",
    "transmission": "CVT",
    "fuelType": "Gasoline",
    "vin": "1N4AL3AP8JC123456",
    "registrationDate": "10/08/2021",
    "status": "active",
    "owner": "Carlos Rodríguez",
    "state": "Jalisco",
    "city": "Guadalajara"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Vehicle not found",
  "code": "VEHICLE_NOT_FOUND"
}
```

## ユースケース

- **保険の検証**: 保険目的で車両詳細を検証します。
- **自動車販売店**: 購入前に車両情報を検証します。
- **フリート管理**: 会社の車両情報を追跡します。
- **法執行機関**: 車両登録および所有権を検証します。
- **デューデリジェンス**: 取引のための車両情報を検証します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/mx/vehiculo/placa
```

- クエリパラメータ: `plate`
