# RUNT- 번호판과 신분증 번호로 차량 검증

> 번호판과 신분증만으로 RUNT 차량 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/vehicle-by-plate-and-identification-card-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate`

소유자 documentType·documentNumber 와 plate 를 쿼리로 보내 RUNT 의 전체 이력·기술 보고서를 조회합니다(SOAT, RC, 검사·등록 신청 등, 제공 시).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 소유자 신분증 유형. CC, CE, PA, NIT 중 하나. |
| `documentNumber` | `string` | Yes | — | 소유자 문서 번호(공백·마침표 없음). Example: `123456789`. |
| `plate` | `string` | Yes | — | 조회할 번호판(보통 5–9자). Example: `ABC123`. |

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

## API가 반환하는 정보

- 보험사 및 보험 종류(계약상 또는 계약외 민사책임, 종합보험/todo riesgo 아님).

### 참고(Notes)

- RUNT는 기술 사양·법적 상태를 포함한 넓은 범위의 정보를 반환합니다.
- **SOAT** 는 콜롬비아 의무 교통사고 보험입니다.
- **`VIGENTE`** 는 보험이 유효한 경우의 예시입니다.
- **`ACTIVO`** 는 등록이 유효한 상태의 예시입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate
```

- Query params: `documentType`, `documentNumber`, `plate`
