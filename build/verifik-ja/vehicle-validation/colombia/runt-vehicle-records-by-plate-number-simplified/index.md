# RUNT — ナンバー別車両（簡易・別名）

> ナンバーと名義人証番号から RUNT 車両の要点情報を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/runt-vehicle-records-by-plate-number-simplified/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified`

車両歴照会の簡易版です。保険・検査履歴などの詳細よりも、法的・物理的な主な状態を素早く確認する用途向けです。クエリに documentType、documentNumber、plate を指定します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 名義人の証明書種別。CC、CE、PA、NIT のいずれか。 |
| `documentNumber` | `string` | Yes | — | 名義人の証番号（スペース・句点なし）。 Example: `123456789`. |
| `plate` | `string` | Yes | — | 照会するナンバー（API の検証ルール上、通常 5〜9 文字）。 Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "capacidadCarga": "0 KILO",
      "cilindraje": "4500",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO VERDE",
      "diasMatriculado": "6686",
      "esRegrabadoChasis": "NO",
      "esRegrabadoMotor": "NO",
      "esRegrabadoSerie": "SI",
      "esRegrabadoVin": "NO",
      "homologaciones": [],
      "idTipoServicio": "2",
      "linea": "T 45",
      "marca": "MAZDA",
      "modelo": "1999",
      "mostrarSolicitudes": "SI",
      "noChasis": "T45LB00445",
      "noPlaca": "WHH662",
      "numRegraSerie": "T45LB9900385RG",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN",
      "pasajerosSentados": "30",
      "pesoBruto": null,
      "prendas": "NO",
      "puertas": "2",
      "repotenciado": "NO",
      "seguridadEstado": "NO",
      "tarjetaServicio": "SI",
      "tieneLTImportacion": true,
      "tipoCarroceria": "CERRADA",
      "tipoCombustible": "DIESEL",
      "tipoServicio": "Público",
      "toneladas": "0.00",
      "validacionDIAN": "Exitoso",
      "vehiculoEnsenanza": "NO",
      "verValidaDIAN": false
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

### メモ

- 詳細版と異なり、**保険・点検履歴などの網羅的データは含まれない**簡易応答です。
- **ACTIVO** は登録が有効で運用可能な状態を指す例です。
- **VIN**・シャーシ番号などは車両同定に利用できます。
- 迅速な車両確認・アクセス制御向けです。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified
```

- Query params: `documentType`, `documentNumber`, `plate`
