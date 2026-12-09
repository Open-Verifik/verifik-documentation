# 🇪🇨 エクアドル — 車両罰金

> ナンバープレートでエクアドル車両の罰金・登録情報を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/ecuador/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/vehiculo/placa/multas`

plate（ナンバープレート）で照会します。登録情報と未払い罰金を返し、コンプライアンス・フリート・リスク確認に利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するプレート（スペースや句点なし）。 Example: `ABC1234`. |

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
    "camvCpn": "T00950479",
    "class": "AUTOMOVIL",
    "cylinderCapacity": "1600",
    "information": null,
    "lastCheckUpDate": "2023/08/31",
    "lastPaymentYear": "2023",
    "lastRegistrationDate": "2019/03/21",
    "manufactureCountry": "MEXICO",
    "model": "SENTRA 1.6 M/T",
    "plate": "ABC1234",
    "purchaseDate": "2010/06/09",
    "reasonMessage": null,
    "registrationCanton": "IBARRA",
    "registrationExpirationDate": "2024/03/19",
    "remission": null,
    "service": "PARTICULAR",
    "status": "ASIGNADO",
    "total": "76.72",
    "usageType": "NO APLICA",
    "year": "2010",
    "multas": [
      {
        "id": "1",
        "infraccion": "92507343",
        "entidad": "MNO-MANCOMUNIDAD DEL NORTE",
        "citacion": "N-ACT0349-00184",
        "placa": "ABC1234",
        "documento": "VEH - 1801442417",
        "fechaDeEmision": "2024-03-11 09:43:26.0",
        "fechaNotificacion": "2024-03-11 09:43:26.0",
        "fechaLimiteDePago": "21-03-2024 09:43:26",
        "puntos": "0",
        "pag": "N",
        "anu": "N",
        "imp": "N",
        "sancion": "46",
        "multa": "0",
        "remision": "0",
        "totalAPagar": "23",
        "articuloliteral": "Art. 391 - Lit. 05.  COND. ESTACIONE EN SITIOS PROHIBIDOS POR LA LEY Y REGLAM",
        "tamanoImagen": "0",
        "bloqueo": "N"
      }
    ]
  },
  "signature": {
    "dateTime": "March 12, 2024 7:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OB2YV"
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

ナンバープレートに紐づくエクアドルの車両について、登録情報（プレート、クラス、モデル等）や現状、サービス種別、登録有効期限、**未払いの罰金**などを取得します。

交通法規へのコンプライアンスやフリート管理に利用できます。

## 機能

- **罰金情報**: プレートに紐づく罰金の一覧と詳細
- **登録情報**: クラス、モデル、ステータス、有効期限など
- **車両仕様**: 排気量、製造国、年式など（ソースが返す範囲）
- **コンプライアンス**: 交通法規に基づくモニタリング
- **多言語サンプル**: JavaScript、Python、PHP、Swift

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ec/vehiculo/placa/multas
```

- Query params: `plate`
