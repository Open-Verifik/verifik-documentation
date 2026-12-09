# 🇧🇴 ボリビア — 車両情報

> ナンバープレートを用いてボリビアの車両に関する情報を取得する車両検証サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

ナンバープレート（plate）でボリビアの車両を照会します。車両詳細・登録情報などを返し、車両検証や コンプライアンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するナンバープレート。 Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

本サービスは、ナンバープレートを用いてボリビア国内に登録された車両の詳細情報を取得します。保険ポリシー番号、ブランド、クラス（例: 業務用オートバイ）、登録地、サービス種別（例: 自家用）、モデルなどを返します。

## 機能

- **車両情報の取得**: ボリビアの車両登記から詳細情報を取得します。
- **ナンバープレート検証**: 国内登録のナンバープレートを照会します。
- **保険情報**: 車両の保険ポリシー番号を取得します。
- **車両分類**: クラス（例: 業務用オートバイ）などの詳細を取得します。
- **登録地**: 登録管轄などの情報にアクセスします。
- **サービス種別**: 自家用・商用などの区分を確認します。
- **ブランド・モデル**: メーカーおよびモデル情報を取得します。
- **複数言語のサンプル**: JavaScript、Python、PHP、Swift の例を提供します。
- **リアルタイムデータ**: 最新の車両情報にアクセスします。
- **エラーハンドリング**: 各種シナリオ向けのエラーレスポンスを返します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Query params: `plate`
