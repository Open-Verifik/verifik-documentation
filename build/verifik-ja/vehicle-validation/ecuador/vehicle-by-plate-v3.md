# エクアドル — ナンバーの車両（v3）

> GET /v3/ec/vehiculo/placa でナンバーからエクアドルの車両を読みます。識別、revision、technicalSheet を含みます。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/ecuador/vehicle-by-plate-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

plate、識別項目、revision、technicalSheet を期待します。不明なナンバーは 404 NotFound です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | エクアドルのナンバー。必須。 Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "plate": "ABC1234",
    "vin": "9BWZZZ377VT004251",
    "brand": "CHEVROLET",
    "model": "SAIL",
    "year": "2020",
    "color": "BLANCO",
    "revision": {
      "lastInspectionYear": "2024",
      "inspections": []
    },
    "technicalSheet": {
      "engine": {},
      "performance": {},
      "dimensions": {}
    }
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
  "message": "\"plate\" is required"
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

**エクアドル車両 v3** 照会は `GET /v3/ec/vehiculo/placa` です。`plate` は必須です。本文には識別項目（`vin`、`brand`、`model`、`year`、`color` とナンバー情報）、検査日のある `revision`、エンジン・性能・寸法の `technicalSheet` があります。

## 応答に含まれる項目

- 識別: `vin`、`brand`、`model`、`year`、`color`
- 検査のある `revision`
- `technicalSheet.engine`、`performance`、`dimensions`

## 用途

- 保険の前に車両を確認します。
- 最後の検査年を読みます。
- VIN をナンバーと一緒に保存します。

---

## API リファレンス

### 注意

- 経路はバージョン 3 です: `/v3/ec/vehiculo/placa`。
- 必須クエリは `plate` だけです。
- 不明なナンバーは 404 `NotFound` です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `plate: "ABC1234"` | 識別、revision、technicalSheet のある 200。 |
| 必須値が無い | Omit `plate` | 409 MissingParameter。 |
| 不明な値 | `plate: "ZZZ0000"` | ナンバーが不明だと 404 NotFound。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
