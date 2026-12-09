# 🇨🇱 チリ — 車両 SOAP

> ナンバープレートと保険証券番号でチリ車両 SOAP 証明書を照会します：ステータス、保険会社、所有者、有効期間、車両情報。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/chile/vehicle-soap/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle-soap`

ナンバープレート（plate）と保険証券番号（policyNumber；サービスは AACH レジストリで下 4 桁を使用）で照会します。一般的なフィールド：status、insuranceCompany、ownerName、ownerRut、validFrom、validTo、brand、model、manufactureYear、engineNumber、premium — 保険コンプライアンス、フリートオンボーディング、クレームワークフローに使用します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | チリナンバー（Patente）、4–6 文字の英数字。 Example: `HTRT86`. |
| `policyNumber` | `string` | Yes | — | 保険証券番号；AACH SOAP 照会では下 4 桁を使用。 Example: `94596506`. |

### Example Query

```json
{
  "plate": "HTRT86",
  "policyNumber": "94596506"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "VIGENTE",
    "plate": "HTRT86",
    "policyNumber": "94596506",
    "vehicleType": "AUTOMOVIL",
    "brand": "TOYOTA",
    "model": "COROLLA",
    "manufactureYear": "2019",
    "engineNumber": "ENG123456",
    "folioNumber": "FOL789",
    "insuranceCompany": "MAPFRE",
    "ownerName": "JUAN PEREZ LOPEZ",
    "ownerRut": "12.345.678-9",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "premium": "$50.000"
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

チリ登録車両の **SOAP**（*Seguro Obligatorio de Accidentes Personales*、人身事故強制保険）照会は、車両の義務的個人事故保険を検証します。**ナンバープレート**と**保険証券番号**で AACH レジストリから保険会社、所有者、有効期間、車両属性を取得します。

## 車両 SOAP 照会

### 注意

- **サンドボックスモード:** プレート **`BBCC12`**–**`BBCC21`** は固定 SOAP プロフィール（`BBCC15` = **VENCIDO**）；**`HTRT86`** + **`policyNumber=94596506`** はデモプロフィール；**`ERR404`** → **404**；未マップのプレートはランダム **200**。
- **サンドボックス例:** `BBCC12`/`94590001`（セダン、MAPFRE）、`BBCC18`/`94590007`（ピックアップ、CHUBB）、`HTRT86`/`94596506`（TOYOTA COROLLA デモ）。
- チリの一般**車両**照会は [🇨🇱 チリ — 車両](/verifik-ja/vehicle-validation/chile) を参照。
- レジストリの**可用性**は環境依存；障害時は **409** タイムアウトの可能性があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle-soap
```

- Query params: `plate`, `policyNumber`
