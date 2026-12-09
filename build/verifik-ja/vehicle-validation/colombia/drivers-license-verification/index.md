# RUNT — 運転免許検証

> RUNT で運転免許の有効性・区分・違反履歴を検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/drivers-license-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

RUNT に登録された運転免許情報を、documentType と documentNumber で照会します。ステータス、カテゴリ、適性証明・申請履歴、違反の有無などが含まれる場合があります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 証明書種別。API 許可: CC, CE, PA, PPT. |
| `documentNumber` | `string` | Yes | — | 証番号（スペース・句点なし）。 Example: `123456789`. |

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
    "documentNumber": "63535709",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "B1",
        "status": "ACTIVA",
        "dueDate": "19/09/2034",
        "expeditionDate": "19/09/2024"
      }
    ],
    "infractions": {
      "tieneMultas": "NO"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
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

- フィールド構成は **RUNT** の返却内容に依存します。
- 本エンドポイントで検証される文書種別は **`CC`**, **`CE`**, **`PA`**, **`PPT`** です。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Query params: `documentType`, `documentNumber`
