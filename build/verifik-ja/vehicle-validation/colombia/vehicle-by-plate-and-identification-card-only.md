# RUNT- プレートと身分証番号による車両検証

> ナンバーと身分証のみで RUNT 車両情報を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/vehicle-by-plate-and-identification-card-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate`

ナンバーと名義人の documentType / documentNumber を クエリ で渡し、RUNT から車両の包括的な履歴と技術レポートを取得します（SOAT、RC 保険、テクノメカニカ、登録関連の申請履歴など、利用可能な場合）。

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
| `plate` | `string` | Yes | — | 照会するナンバー（API 検証上、通常 5〜9 文字）。 Example: `ABC123`. |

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
    "informacionGeneral": {
      "noLicenciaTransito": "10021312347",
      "estadoDelVehiculo": "ACTIVO",
      "tipoServicio": "Particular",
      "claseVehiculo": "CAMIONETA",
      "marca": "MAZDA",
      "linea": "CX-30",
      "modelo": "2021",
      "color": "MACHINE GRAY",
      "noMotor": "PY402912330",
      "noChasis": "3MVDM2WLAML234946",
      "noVin": "3MVDM2WLAML234946",
      "cilidraje": "2488",
      "tipoCarroceria": "WAGON",
      "fechaMatricula": "17/10/2020",
      "tieneGravamenes": "NO",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "clasificacion": "AUTOMOVIL",
      "tipoCombustible": "GASOLINA",
      "noPlaca": "ABC123",
      "puertas": "5"
    },
    "datosTecnicos": {
      "pesoBrutoVehicular": "1939",
      "noEjes": "2",
      "pasajerosSentados": "5"
    },
    "soat": [
      {
        "noPoliza": "355100023467200",
        "fechaExpedicion": "03/10/2023",
        "fechaVigencia": "17/10/2023",
        "fechaVencimiento": "16/10/2024",
        "entidadExpideSoat": "SEGUROS COMERCIALES BOLIVAR S.A",
        "estado": "VIGENTE",
        "tipoTarifa": "221"
      }
    ],
    "polizasResponsabilidadCivil": [],
    "tecnoMecanica": [
      {
        "vigente": "NO APLICA"
      }
    ],
    "solicitudes": [
      {
        "noSolicitud": "124539870",
        "fechaSolicitud": "17/10/2020",
        "estado": "AUTORIZADA",
        "tramitesRealizados": "Tramite matricula inicial",
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 14, 2024 2:23 PM"
  },
  "id": "DWTV2"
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

## APIが返す情報

- 保険会社と保険種類（契約上または契約外の民事責任。総合保険／todo riesgo ではない）。

### メモ

- RUNT から技術仕様・法的ステータスを含む広範な情報が返ります。
- **SOAT** はコロンビアの自賠責（交通事故）保険です。
- **`VIGENTE`** は保険が有効な状態の例です。
- **`ACTIVO`** は登録が有効で運用可能な状態の例です。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate
```

- Query params: `documentType`, `documentNumber`, `plate`
