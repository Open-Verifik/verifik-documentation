# ペルー - 車両差押命令（SATリマ）

> GET /v2/pe/vehiculo/captura-lima でリマ SAT の車両差押命令をナンバープレートから照会します。命令がないプレートも HTTP 200 です。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/captura-lima/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/captura-lima`

リマの税務機関（SAT）に、車両 plate がリマ県で差押命令を受けているかを照会します。命令がないプレートも成功レスポンスです。hasCaptureOrder は false、orders は空です。命令があるとき、message は SAT の公式文で、orders の各要素には concept、ソル建て amount、period、documentNumber が含まれます。status は SAT が送ったときだけ入ります。公開フォームに列名があるとき、columns は元の見出しを保持します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 車両ナンバー。5〜8文字の英数字、スペースなし。F1E120 には命令があり、V0R660 にはありません。 |
| `force` | `boolean` | No | — | 任意。true または 1 を送ると保存済みの結果を使わず、SAT を再照会します。 |

### Example Query

```json
{
  "plate": "F1E120",
  "force": "true"
}
```

### Sample Responses

#### 命令なし

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 命令あり

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### 注意

- 照会範囲はリマ県のみです。
- `plate` はスペースやハイフンなしの 5〜8 文字の英数字で送ってください。
- 差押命令がないプレートも **HTTP 200** です。**404** は 5〜8 文字の英数字でないプレートだけです。
- `amount` はソル表記です（`S/ 505.86`）。SAT が状態を送らないとき `status` は空です。
- `F1E120` には差押命令があります。`V0R660` にはありません。
- SAT を照会できないときは **409** と `Endpoint_out_of_service` を返します。
- **サンドボックス**では、`ABC10001` に命令があり、`ABC10002` にはありません。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

- Query params: `plate`, `force`
