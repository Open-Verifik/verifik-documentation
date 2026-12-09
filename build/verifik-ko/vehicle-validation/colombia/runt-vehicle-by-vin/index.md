# 🇨🇴 RUNT — VIN 차량 확인

> 콜롬비아 RUNT에서 VIN으로 차량의 상세 이력·기술 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/runt-vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-vin`

vin 을 쿼리로 보내 콜롬비아 RUNT 에 등록된 차량의 전체 이력·기술 보고서를 조회합니다. 번호판이 없거나 현장 점검 시 차대 번호로 본차 여부를 확인할 때 유용합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | 조회할 17자리 VIN(공백 없음, RUNT 등록 형식). Example: `JTEBH9FJ7DK091425`. |

### Example Query

```json
{
  "vin": "JTEBH9FJ7DK091425"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informacionGeneral": {
      "estadoDelVehiculo": "ACTIVO",
      "marca": "TOYOTA",
      "linea": "PRADO",
      "modelo": "2013",
      "noVin": "JTEBH9FJ7DK091425",
      "noPlaca": "NET603",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
    },
    "vin": "JTEBH9FJ7DK091425"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 10, 2025 8:12 PM"
  },
  "id": "BJ24Z"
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
  "message": "missing vin"
}
```

## API가 반환하는 정보

- 보험사 및 보험 종류(계약상 또는 계약외 민사책임, 종합보험/todo riesgo 아님).

### 참고(Notes)

- **VIN** 은 차량당 부여된 **17자리** 식별 번호입니다.
- 응답에는 일반 정보·SOAT·검사 이력 등 **RUNT** 에서 제공되는 필드가 포함될 수 있습니다(데이터에 따라 다름).
- **`ACTIVO`** 는 등록이 유효한 상태의 예시입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-vin
```

- Query params: `vin`
