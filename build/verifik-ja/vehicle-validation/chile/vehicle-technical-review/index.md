# 🇨🇱 チリ - 車両技術検査

> GET /v3/cl/vehicle でナンバープレートからチリ車両の技術検査ステータス、検査履歴、および利用可能な場合の技術仕様データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/chile/vehicle-technical-review/

### Endpoint

**GET** `https://api.verifik.co/v3/cl/vehicle`

ナンバープレートに対するチリ技術検査データを返します。車両属性、検査履歴、および利用可能な場合の任意の technicalSheet（engine、performance、dimensions）を含みます。フリートコンプライアンス、保険、クレーム、車両オンボーディングに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | v3 対応のチリ車両ナンバー形式。例: 4文字+2数字、または2文字+4数字。 Example: `XH6640`. |

### Example Query

```json
{
  "plate": "XH6640"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "XH6640",
    "vehicle": {
      "plate": "XH6640",
      "type": "CAMIONETA (CAP. DE CARGA MENOR A 1.750 KGS.) [B] (A2)",
      "mark": "PEUGEOT",
      "model": "PARTNER TOLE 1.9",
      "year": "2004",
      "engineNumber": "10DXDM0003203",
      "chasisNumber": "60548210",
      "vin": null,
      "sealType": "SELLO VERDE"
    },
    "history": [
      {
        "date": "2026-01-12",
        "plantCode": "PRT-014",
        "plantName": "REVISIONES METROPOLITANA",
        "certificateNumber": "RT-XH6640-2026",
        "expirationDate": "2027-01-12",
        "status": "APROBADA"
      }
    ],
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.6L",
        "fuel": "Petrol (Gasoline)",
        "powerHp": "110 Hp"
      },
      "performance": {
        "cityConsumption": "8.2 l/100 km",
        "highwayConsumption": "5.9 l/100 km"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5",
        "length": "4300 mm"
      }
    }
  },
  "signature": {
    "dateTime": "June 30, 2026 12:00 PM",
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

#### 409 Invalid_plate_format

```json
{
  "code": "Invalid_plate_format",
  "message": "Plate must match Chile vehicle format ABCD12 (4 letters and 2 digits) or XH6640 (2 letters and 4 digits)"
}
```

#### 409 timeout_data_source

```json
{
  "code": "timeout_data_source",
  "message": "timeout_data_source"
}
```

チリ車両の **技術検査 / 点検** データが必要なときにこの endpoint を使用します。ナンバープレートで車両詳細、検査場、証明書番号、有効期限、検査ステータス、および利用可能な場合の技術仕様フィールドを取得します。

関連するチリ車両 endpoint:

- **車両情報 (`v2/cl/vehicle`)**：メーカー、モデル、所有者 RUT、エンジン、シャシー、罰金、盗難フラグなどの一般登録データ。
- **車両技術検査 (`v3/cl/vehicle`)**：技術検査ステータス、履歴、および利用可能な場合の技術仕様データ。
- **車両 SOAP (`v2/cl/vehicle-soap`)**：ナンバーと証券番号による強制人身事故保険証明書。

### Notes

- 一致する技術データがない場合、`technicalSheet` は `null` または部分的にしか埋まらないことがあります。
- `XH6640`、`FHDJ31`、`DCCH18` は安定した技術検査プロファイルを返します。
- `BB985` は v3 ナンバー形式に一致しないため `409 Invalid_plate_format` を返します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v3/cl/vehicle
```

- Query params: `plate`
