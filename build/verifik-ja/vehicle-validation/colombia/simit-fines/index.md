# SIMIT — 反則金（Comparendos）

> SIMIT 交通違反・反則金照会サービス。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/simit-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendos`

交通違反照会サービスは、コロンビアにおける特定の車両に関連する交通違反の詳細情報を提供します。車両のナンバープレートを入力することで、各違反のステータス、日付、場所、違反種別などの包括的な詳細を取得できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: CC, PA, CE, TI, RC。 |
| `documentNumber` | `string` | Yes | — | 照会する文書番号。スペースやドットを含めずに入力してください。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "comparendos": [
      {
        "tipovehiculo": "AUTOMOVIL",
        "estadoComparendo": "Pendiente",
        "fechaComparendo": "2016/02/23",
        "fotodeteccion": false,
        "NúmeroComparendo": "2561200100015264662173",
        "placavehiculo": "AAA123",
        "secretariaComparendo": "Ricaurte",
        "total": 344730,
        "idOrganismoTransito": "25612123",
        "codigoInfraccion": "C35",
        "descripcionInfraccion": "No realizar la revisión técnico-mecánica en el plazo legal establecido o cuando el vehiculo no se encuentre en adecuadas condiciones técnico-mecánicas o de emisión de gases, aun cuando porte los certificados correspondientes.",
        "direccionComparendo": "CARRERA 9 CON CALLE 10 AGUA DE DIOS",
        "infractorComparendo": "CAR BER",
        "serviciovehiculo": "Particular"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 13, 2023 6:17 AM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### 注意事項

- SIMIT はコロンビアの統合交通違反システムです。
- "Comparendo" は交通違反のスペイン語表現です。
- 罰金はコロンビアペソ（COP）で表示されます。
- ステータス "Pendiente" は、違反が未払いであることを示します。
- 写真検知による違反は `fotodeteccion: true` でマークされます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendos
```

- Query params: `documentType`, `documentNumber`
