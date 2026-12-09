# ボゴタ — ピコ・イ・プラカ

> コロンビア・ボゴタ登録車両のピコ・イ・プラカ（交通規制）情報を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa/

### Endpoint

**GET** `https://api.verifik.co/v2/co/vehiculo/pico-y-placa`

ボゴタに登録された車両について、ピコ・イ・プラカ（ナンバー末尾による通行制限）のリアルタイム情報を取得します。照会した plate に例外（障がいその他の承認済み免除など）がある場合は、応答に反映される場合があります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 照会するナンバー（スペースなし・ボゴタ形式）。 Example: `ABC123`. |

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
    "placa": "ABC123",
    "causalExcepcion": "Discapacidad - Documento #: 12345678",
    "activoDesde": "16-06-2022 07:00:28 PM",
    "estado": "ACTIVO",
    "detalles": {
      "informaciónDeLaExcepcion": [
        "Tipo Excepción: Discapacidad",
        "Descripción: vehiculos de personas con discapacidad.Automotores que transporten o sean conducidos por personas con discapacidad permanente, cuya condición motora, sensorial o mental limite su movilidad, siempre y cuando cumplan las normas establecidas.",
        "Fecha Registro: 16-06-2022 05:25:29 PM"
      ],
      "observaciones": [
        "Información validada ante en RUNT. "
      ],
      "informaciónDeLaPersonaEnCondicionDeDiscapacidad": [
        "Nombres: MATEO VERIFIK",
        "No. Documento: 1112345678"
      ],
      "informaciónDelvehiculo": [
        "Placa: EHO820",
        "ACTIVO"
      ]
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 10:55 AM"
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
  "message": "missing plate"
}
```

### メモ

- 対象は**ボゴタに登録された車両**です。
- 規制はナンバー**末尾数字**に基づきます。
- **特別許可**（障がい・緊急等）がある場合は例外として返ることがあります。
- **`ACTIVO`** は当該例外が有効であることを示す例です。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/vehiculo/pico-y-placa
```

- Query params: `plate`
