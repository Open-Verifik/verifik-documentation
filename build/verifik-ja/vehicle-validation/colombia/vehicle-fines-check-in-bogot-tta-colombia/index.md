# ボゴタ — 車両反則金（TTA）

> ボゴタ交通当局（TTA）経由の車両反則金照会サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/vehicle-fines-check-in-bogot-tta-colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/fines`

コロンビア・ボゴタ登録の車両について、ナンバープレート（plate）で反則金・違反情報を照会します。レスポンスには種別、ステータス、番号、日付、支払い関連などの詳細が含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するプレート。スペースやピリオドを含めないでください。 Example: `ABC123`. |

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
    "fines": [
      {
        "type": "Comparendo - comparendera",
        "status": "vigente",
        "number": "11001000000035429360",
        "plate": "ABC123",
        "impositionDate": "14/11/2022",
        "notificationDate": "14/11/2022",
        "balance": "468500",
        "discountValue": "0",
        "pendingBalance": "549500",
        "interest": "81000",
        "total": "549500",
        "totalCollections": "0",
        "impositionMedium": "Control en vía apoyado en dispositivos móviles",
        "courseAttendanceMessage": null,
        "installmentNumber": "0",
        "installmentStatus": null,
        "installmentCount": "0",
        "documentType": "C",
        "documentNumber": "123456789",
        "name": "MATEO VERIFIK",
        "moratoryInterest": "0"
      }
    ],
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 4:03 PM"
  },
  "id": "Y5GS6"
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
  "message": "missing plate"
}
```

### メモ

- ステータス **vigente** は反則金が有効で支払いが必要であることを示します。
- **`total`** には元の金額に加え、発生した利息が含まれる場合があります。
- 支払いや異議申し立てでは **`number`** で各反則金を参照してください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/fines
```

- Query params: `plate`
