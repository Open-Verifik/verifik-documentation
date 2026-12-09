# Fasecolda — 保険請求・事故履歴

> Fasecolda 公式データでコロンビア車両の保険事故・請求履歴を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/sinister-verification-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Fasecolda のデータで、車両の事故・保険金請求（sinister）履歴を取得します。コロンビアのナンバー plate を クエリ（?plate=）で渡します。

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
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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

- エンドポイント名の **sinister** はコロンビアの保険用語で保険事故・請求を指します。
- **Pérdida Menor Cuantía** は小額損失など軽微な区分の例です。
- 各レコードには請求 ID・事故日・保護区分などが含まれます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Query params: `plate`
