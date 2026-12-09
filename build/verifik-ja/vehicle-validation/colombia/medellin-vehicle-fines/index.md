# 🇨🇴 メデジン - 交通反則

> GET /v2/co/medellin/vehicle/fines でメデジン登録車両の地方交通反則と comparendo を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/medellin-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/medellin/vehicle/fines`

コロンビア・メデジンのナンバーに対する地方交通反則と comparendoを返します。違反行、金額、違反者情報（利用可能な場合）を含みます。市政コンプライアンス、フリート管理、メデジン mobility 記録に限定したデューデリジェンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | ナンバー（5–8 文字）。スペースやピリオドなし。 Example: `ABC10001`. |

### Example Query

```json
{
  "plate": "ABC10001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "ABC10001",
    "informacionComparendo": [
      {
        "numeroComparendo": "MDL202400000001",
        "placa": "ABC10001",
        "fecha": "15/01/2024",
        "valor": 180000,
        "estado": "Pendiente",
        "codigoInfraccion": "C29",
        "descripcionInfraccion": "Transitar en sitios prohibidos."
      }
    ],
    "valorTotalAdeudado": 180000,
    "valorTotalPago": 0
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "\"plate\" is required"
}
```

### 備考

- **Sandbox:** ナンバー **`ABC10001`**–**`ABC10010`** は固定フィクスチャ; **`ERR404`** → **404**。
- **メデジンのみ**対象; 全国 SIMIT は [SIMIT - 反則](/vehicle-validation/colombia/simit-fines) を参照。
- 市政ポータルの**可用性**は変動する場合があり、障害時は **5xx** エラーになることがあります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/medellin/vehicle/fines
```

- Query params: `plate`
