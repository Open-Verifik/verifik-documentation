# スペイン

> Verifik 経由でナンバープレート（matrícula）によりスペインの車両登録データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/vehicle`

スペインのナンバープレートに対する車両情報を返します。該当する場合、メーカー、モデル、年式、車両種別などのフィールドが含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するナンバープレート（スペース不可）。 Example: `5684CCD`. |

### Example Query

```json
{
  "plate": "5684CCD"
}
```

### Sample Responses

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

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/es/vehicle
```

- Query params: `plate`
