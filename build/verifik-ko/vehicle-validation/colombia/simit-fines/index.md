# 🇨🇴 SIMIT — 과태료

> SIMIT 교통 위반 통고 및 과태료 서비스.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/simit-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendos`

교통 위반 통고 서비스는 콜롬비아의 특정 차량에 연결된 교통 위반 통고에 대한 상세 정보를 제공합니다. 차량의 번호판을 입력하면 통고 상태, 일자, 위치, 위반 종류 등 각 통고에 대한 종합 정보를 조회할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 문서 종류. 허용 값: CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | 조회할 문서 번호. 공백이나 점 없이 입력합니다. Example: `123456789`. |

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

### 비고

- SIMIT은 콜롬비아의 통합 교통 위반 시스템입니다.
- "Comparendo"는 교통 위반 통고를 의미하는 스페인어 용어입니다.
- 과태료는 콜롬비아 페소(COP)로 제공됩니다.
- 상태 "Pendiente"는 통고가 미납 상태임을 의미합니다.
- 사진 단속 위반은 `fotodeteccion: true` 로 표시됩니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendos
```

- Query params: `documentType`, `documentNumber`
