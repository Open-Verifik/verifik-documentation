# 米国 — 車両の安全リコール

> 米国車両の公式の安全リコール、安全キャンペーン、欠陥調査を、VIN またはメーカー/モデル/年式で照会できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/united-states/vehicle-safety-recalls/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle/recalls`

未完了の自動車安全リコールと欠陥キャンペーンを、VIN または車両のメーカー/モデル/年式の組み合わせで照会します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Conditional | — | 標準化された 17 文字の車両識別番号（例: 5YJSA1E26MF123456）。make、model、modelYear を指定しない場合は必須です。 |
| `make` | `string` | Conditional | — | 車両メーカー（例: TESLA、FORD、TOYOTA）。vin を指定しない場合は必須です。 |
| `model` | `string` | Conditional | — | 車両のモデル名（例: MODEL S、F-150、CAMRY）。vin を指定しない場合は必須です。 |
| `modelYear` | `string` | Conditional | — | 4 桁の年式（例: 2021）。vin を指定しない場合は必須です。 |

### Example Query

```json
{
  "vin": "5YJSA1E26MF123456"
}
```

### Sample Responses

#### 200 (Active Recalls Found)

```json
{
  "data": {
    "vin": "5YJSA1E26MF123456",
    "make": "TESLA",
    "model": "MODEL S",
    "modelYear": "2021",
    "recallsCount": 2,
    "hasRecalls": true,
    "recalls": [
      {
        "campaignNumber": "21V001000",
        "component": "FORWARD COLLISION AVOIDANCE",
        "summary": "The forward-facing cameras may experience intermittent communication loss.",
        "consequence": "Intermittent camera communication may disable safety assist features, increasing crash risk.",
        "remedy": "The manufacturer will inspect and deploy an over-the-air firmware update free of charge.",
        "reportReceivedDate": "2021-01-15"
      },
      {
        "campaignNumber": "21V002000",
        "component": "SEAT BELTS:FRONT:RETRACTOR",
        "summary": "Front row seat belt shoulder anchors may not have been secured properly during assembly.",
        "consequence": "An unanchored seat belt may not adequately restrain an occupant in a collision.",
        "remedy": "Dealers will inspect and tighten the anchor fasteners to proper torque specification.",
        "reportReceivedDate": "2021-06-20"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No Open Recalls)

```json
{
  "data": {
    "vin": "1HGCR2F83HA000000",
    "make": "HONDA",
    "model": "ACCORD",
    "modelYear": "2017",
    "recallsCount": 0,
    "hasRecalls": false,
    "recalls": []
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either vin or the combination of (make, model, modelYear) must be provided."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official vehicle safety authority service is temporarily unavailable. Please retry shortly."
}
```

**米国車両安全リコール API** は、連邦政府の公式な車両安全記録を照会し、米国の道路を走行する自動車に関する実施中の安全キャンペーン、未完了の欠陥対策、メーカーのリコールを取得します。

固有の 17 文字の車両識別番号（VIN）で個別の車両を確認する場合も、メーカー、モデル、年式で商用車両全体を調べる場合も、このエンドポイントは欠陥の概要、リスクの影響、対策、キャンペーン識別番号を公式の車両安全当局から直接提供します。

---

## API リファレンス

### 注意事項

- **連邦安全基準:** リコールキャンペーンは、Federal Motor Vehicle Safety Standards（FMVSS）に従って公式の車両安全当局が取りまとめた、公式の欠陥認定と安全通知を反映しています。
- **車両管理と保険引受:** 保険会社、自動車ローン会社、車両管理者は、リースの承認や法人向け保険証券の発行前に、緊急の修理が必要な車両を特定するためにこのエンドポイントを利用します。
- **対策費用の免除:** 米国連邦法により、安全リコールの修理は、車両の所有履歴や保証状況にかかわらず、ブランドの正規ディーラーが無償で行います。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **リコールのある車両（17 文字の VIN）** | `vin: "5YJSA1E26MF123456"` | `200 OK` — `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"`, `recallsCount: 2`, `hasRecalls: true` |
| **リコールのある車両（メーカー/モデル/年式）** | `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"` | `200 OK` — `recallsCount: 2`、`hasRecalls: true`、リコールキャンペーンの全詳細 |
| **VIN が見つからない** | `vin: "00000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **パラメータ不足** | `vin` と `make`/`model`/`modelYear` を省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/usa/vehicle/recalls
```

- クエリパラメータ: `vin`、`make`、`model`、`modelYear`
