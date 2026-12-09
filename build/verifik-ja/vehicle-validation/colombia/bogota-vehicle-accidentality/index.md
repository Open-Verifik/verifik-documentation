# ボゴタ — 交通事故履歴

> ボゴタ登録車両の事故履歴（日付、様式番号、深刻度）をナンバーで照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/bogota-vehicle-accidentality/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/accidentality`

コロンビア・ボゴタに登録された車両の事故履歴を取得します。クエリ plate にナンバーを指定します。レスポンスの accident 配列には日付、様式（form）、深刻度（seriousness）が含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するプレート。5～6文字。スペースやピリオドを含めないでください。 Example: `ABC123`. |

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
    "accident": [
      {
        "date": "VIERNES, 20 FEBRERO 2015 00:00",
        "form": "A1689",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "LUNES, 10 FEBRERO 2014 00:00",
        "form": "A1428611",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "SÁBADO, 9 MARZO 2013 00:00",
        "form": "A1247163",
        "seriousness": "SOLO DAÑOS"
      }
    ],
    "plate": "TSP331"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:58 PM"
  },
  "id": "3C9YY"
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

- **SOLO DAÑOS** は物損のみ（負傷なし）を意味します。
- **`form`** は公式の事故届・報告書の参照番号です。
- **`date`** はスペイン語表記（曜日と日付）で返る場合があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/accidentality
```

- Query params: `plate`
