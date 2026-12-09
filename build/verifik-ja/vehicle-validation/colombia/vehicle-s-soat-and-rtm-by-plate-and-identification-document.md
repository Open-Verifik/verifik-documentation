# RUNT — SOAT・RTM 検証

> ナンバーと身分証で SOAT（任意保険）と RTM（車検）の状態を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/vehicle-s-soat-and-rtm-by-plate-and-identification-document/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

ナンバーと名義人の documentType / documentNumber で RUNT の車両情報を取得します。/v2/co/runt/vehicle-by-plate より軽い用途向けです。必要に応じ audit クエリ（文字列の真偽）を使用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 名義人の証明書種別。CC、CE、PA、NIT のいずれか。 |
| `documentNumber` | `string` | Yes | — | 証番号（スペース・句点なし）。 Example: `123456789`. |
| `plate` | `string` | Yes | — | 照会するナンバー（API 検証上 5〜9 文字）。サーバーは大文字に正規化します。 Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "marca": "MAZDA",
      "linea": "T 45",
      "modelo": "1999",
      "noPlaca": "WHH662",
      "estadoDelVehiculo": "ACTIVO",
      "tipoServicio": "Público",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

### 注記

- 包括的な履歴は **`GET /v2/co/runt/vehicle-by-plate`** を参照してください。
- 簡易版は **`GET /v2/co/runt/vehicle-by-plate-simplified`** です。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Query params: `documentType`, `documentNumber`, `plate`
