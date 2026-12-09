# ペルー — 車両保険（SOAT）

> 本サービスは、ペルーにおける車両の保険ステータスに関する情報を提供します。保険会社名、契約開始日・終了日、車両のナンバープレート、契約番号、用途種別、車両クラス、契約ステータスなどの詳細を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/vehicle-insurance/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/soat`

本サービスは、ペルーにおける車両の保険ステータスに関する情報を提供します。保険会社名、契約開始日・終了日、車両のナンバープレート、契約番号、用途種別、車両クラス、契約ステータスなどの詳細を返します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するナンバープレート。スペースやドットを含めずに入力してください。 Example: `ABC123`. |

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
    "plate": "ABC123",
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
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

## ユースケース

- **SOAT 検証**: 強制交通事故保険（SOAT）の現在の有効性を検証します。
- **保険サービス**: 有効な契約および有効期限を検証します。
- **交通管理**: 強制保険の遵守を検証します。
- **運送会社**: フリート車両の保険を検証します。
- **コンプライアンス検証**: 契約の有効性を確認します。

## 機能

- ✅ ナンバープレートによる照会
- ✅ SOAT の完全な契約情報
- ✅ 保険会社名
- ✅ 契約開始日および終了日
- ✅ 契約ステータス（有効 / 無効）
- ✅ 一意の契約コード
- ✅ SBS 保険会社コード
- ✅ 警察管理日
- ✅ Verifik.co による認証済みレスポンス

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Query params: `plate`
