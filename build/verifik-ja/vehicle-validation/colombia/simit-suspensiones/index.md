# SIMIT — 免許停止

> コロンビア SIMIT で身分証により運転免許の停止・取消情報を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/simit-suspensiones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/suspensiones`

SIMIT で、運転免許の停止・取消や関連制裁（ソースが返す場合は決議番号・日付など）を照会します。名義人は documentType と documentNumber で指定します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 名義人の証明書種別。例: CC, PA, CE, TI, RC, NIT。 |
| `documentNumber` | `string` | Yes | — | 照会する番号（スペース・句読点なし）。長さ超過時は 409 になることがあります。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ LOPEZ",
    "fullName": "JUAN CARLOS PEREZ LOPEZ",
    "suspensiones": [
      {
        "numeroResolucion": "RES-2024-000123",
        "fechaSuspension": "2024/03/15",
        "estado": "VIGENTE",
        "motivo": "Sanción por acumulación de puntos"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 8, 2026 11:00 PM"
  },
  "id": "IDNT1"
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
  "message": "missing documentType. missing documentNumber"
}
```

### 注記

- **SIMIT** はコロンビアの全国的交通違反・制裁データベースです。
- `data` のキー名や配列は**上流の SIMIT** に依存します（例は代表的な形）。
- **`suspensiones`** が空の場合は、その照会で停止がなかった可能性があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

- Query params: `documentType`, `documentNumber`
