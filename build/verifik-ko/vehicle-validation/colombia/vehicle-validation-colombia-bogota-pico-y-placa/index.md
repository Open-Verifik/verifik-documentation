# 🇨🇴 보고타 — 피코이플라카

> 콜롬비아 보고타 등록 차량의 피코 이 플라카(교통 제한) 정보를 실시간으로 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa/

### Endpoint

**GET** `https://api.verifik.co/v2/co/vehiculo/pico-y-placa`

보고타에 등록된 차량의 피코 이 플라카(번호판 끝자리 통행 제한) 실시간 정보를 조회합니다. 조회한 plate 에 예외(장애 등 승인된 면제)가 있으면 응답에 포함될 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 번호판(공백 없음·보고타 형식). Example: `ABC123`. |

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

### 참고(Notes)

- **보고타** 등록 차량만 해당합니다.
- 제한은 번호판 **끝자리**를 기준으로 합니다.
- **특별 허가**(장애·긴급 등)가 있으면 예외로 반환될 수 있습니다.
- **`ACTIVO`** 는 해당 예외가 유효함을 나타내는 예시입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/vehiculo/pico-y-placa
```

- Query params: `plate`
