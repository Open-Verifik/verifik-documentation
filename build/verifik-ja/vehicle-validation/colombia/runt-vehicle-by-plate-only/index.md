# RUNT - ナンバープレートのみの車両記録

> 所有者の書類種別・番号なしで、ナンバープレートのみによりコロンビア RUNT の車両を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/runt-vehicle-by-plate-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-only`

plate をクエリパラメータとして送信します。ハンドラは完全な RUNT 車両形を返します。氏名・技術・状態セクションは利用可能なときに含まれます。所有者書類フィールドは必須ではなく、null で返ることがあります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | コロンビアのナンバープレート。英数字 5〜9 文字。 Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "datosTecnicos": {
      "noEjes": "2",
      "pasajerosSentados": "5",
      "pesoBrutoVehicular": "1650"
    },
    "documentNumber": null,
    "documentType": null,
    "garantiasFavorDe": [],
    "garantiasMobiliarias": [],
    "informacionBlindaje": {},
    "informacionGeneral": {
      "cilidraje": "1600",
      "claseVehiculo": "AUTOMOVIL",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO PERLA",
      "estadoDelVehiculo": "ACTIVO",
      "fechaMatricula": "15/03/2018",
      "linea": "COROLLA",
      "marca": "TOYOTA",
      "modelo": "2020",
      "noChasis": "9FB10000001",
      "noLicenciaTransito": "110000001",
      "noMotor": "MTR0000001",
      "noPlaca": "AA123BA",
      "noVin": "9FB10000001",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "puertas": "4",
      "repotenciado": "NO",
      "tarjetaRegistro": null,
      "tarjetaServicio": "NO",
      "tieneGravamenes": "NO",
      "tipoCarroceria": "SEDAN",
      "tipoCombustible": "GASOLINA",
      "tipoServicio": "Particular"
    },
    "limitacionPropiedad": [],
    "normalizacionSaneamiento": [],
    "plate": "AA123BA",
    "polizasResponsabilidadCivil": [],
    "soat": [
      {
        "entidadExpideSoat": "SEGUROS DEL ESTADO S.A.",
        "estado": "VIGENTE",
        "fechaExpedicion": "01/01/2024",
        "fechaVencimiento": "31/12/2024",
        "fechaVigencia": "02/01/2024",
        "noPoliza": "SOAT-000001",
        "tipoTarifa": "221"
      }
    ],
    "solicitudes": [
      {
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
        "estado": "AUTORIZADA",
        "fechaSolicitud": "15/03/2018",
        "noSolicitud": "110000001",
        "tramitesRealizados": "Tramite matricula inicial"
      }
    ],
    "tarjetaOperacion": {},
    "tecnoMecanica": [
      {
        "vigente": "SI"
      }
    ],
    "vin": "9FB10000001"
  },
  "signature": {
    "dateTime": "September 16, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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

#### 409（利用不可）

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

**ナンバープレートのみ**で RUNT の公式車両情報を照会します。[車両（ナンバー・詳細）](/verifik-ja/vehicle-validation/colombia/runt-vehicle-by-plate) とは異なり、所有者の `documentType` および `documentNumber` は**不要**です。

所有者書類がなくても、コロンビアのプレートについて氏名・技術・状態ブロックが必要な場合に使います。

## API が返す内容

- **`informacionGeneral`** — プレート、ブランド、ライン、モデル、クラス、サービス、状態、登録フィールド（ある場合）
- **`datosTecnicos`** — 技術フィールド（ある場合）
- **`soat[]`** や **`tecnoMecanica[]`** などの期限付きブロック（ある場合）
- その他の RUNT 車両ブロック（`solicitudes`、`polizasResponsabilidadCivil` など、応答に含まれる場合）
- **`documentType`** と **`documentNumber`** は `null` になることがあります
- Verifik による**署名済み**応答

## API リファレンス

### 注意

- AppFeature コードは **`colombia_api_runt_vehicle_by_plate_only`** です。
- このルートは [GET `/v2/co/runt/vehicle-by-plate`](/verifik-ja/vehicle-validation/colombia/runt-vehicle-by-plate) のプレートのみ版です。所有者の `documentType` / `documentNumber` は受け付けません。
- ペイロードの `documentType` と `documentNumber` は `null` になることがあります。
- 氏名・技術・状態ブロックは存在する場合に返されます。空の配列やオブジェクトは、そのセクションに行がなかったことを意味します。
- サンドボックスでは **`AA123BA`** と **`ABC10001`–`ABC10010`** が安定した 200 を返します。**`ERR40401`** は **404** `NotFound` です。
- **409** はバリデーションエラーと、サービスが一時的に利用できない場合に使われます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-only
```

- Query params: `plate`
