# 🇦🇷 アルゼンチン — 車両情報

> ナンバープレートを用いてアルゼンチンの車両情報を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/vehicle`

ナンバープレート（plate）でアルゼンチンの車両を照会します。車両詳細・登録情報などを返し、車両検証や コンプライアンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | メルコスール形式 AA-123-BB（AA123BB として送信。スペースや句点なし）。 |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "HERMANN",
    "codeRegistrySectional": "2097",
    "isPlateMercosur": "true",
    "model": "FURGON",
    "plate": "AA123BB",
    "recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
    "registrationDenomination": "CAPITAL FEDERAL N° 097",
    "registrationLocality": "CABA",
    "registrationProvince": "",
    "type": "MOTOVEHICULO",
    "version": "S.FP.3E.98 2+1",
    "year": "2021"
  },
  "signature": {
    "dateTime": "October 10, 2025 6:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2SJOD"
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

アルゼンチン車両情報サービスは、ナンバープレートを用いて国内登録車両の詳細を取得します。メーカー、モデル、年式、エンジン仕様、登記情報などを含む包括的なデータを返します。

### 関連アルゼンチン車両サービス

- [アルゼンチン 車両 v3](/verifik-ja/vehicle-validation/argentina/vehicle-v3) は車両識別子、アクティブ保険の状態、技術シートデータ（利用可能な場合）を返します。
- [ブエノスアイレス — 交通違反](/verifik-ja/vehicle-validation/argentina/buenos-aires-traffic-infractions) はナンバープレートで交通違反記録を照会します。
- [ブエノスアイレス — 技術検査](/verifik-ja/vehicle-validation/argentina/buenos-aires-technical-inspection) は VTV 技術検査履歴を照会します。
- [アルゼンチン RTO](/verifik-ja/vehicle-validation/argentina/rto) は RTO 検査記録を照会します。

## ユースケース

- **保険**: 車両詳細の確認に利用
- **ディーラー**: 購入前の車両情報検証
- **フリート管理**: 社有車の情報管理
- **コンプライアンス**: 登録・名義の確認
- **デューデリジェンス**: 取引前の車両情報確認

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Query params: `plate`
