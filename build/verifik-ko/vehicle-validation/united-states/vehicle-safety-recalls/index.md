# 미국 — 차량 안전 리콜

> VIN 또는 제조사/모델/연식으로 미국 차량의 공식 안전 리콜, 안전 캠페인, 결함 조사를 조회하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/united-states/vehicle-safety-recalls/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle/recalls`

VIN 또는 차량 제조사/모델/연식 조합으로 진행 중인 안전 리콜과 결함 캠페인을 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Conditional | — | 표준 17자리 차량 식별 번호(예: 5YJSA1E26MF123456). make, model, modelYear를 제공하지 않으면 필수입니다. |
| `make` | `string` | Conditional | — | 차량 제조사(예: TESLA, FORD, TOYOTA). vin을 제공하지 않으면 필수입니다. |
| `model` | `string` | Conditional | — | 차량 모델명(예: MODEL S, F-150, CAMRY). vin을 제공하지 않으면 필수입니다. |
| `modelYear` | `string` | Conditional | — | 4자리 연식(예: 2021). vin을 제공하지 않으면 필수입니다. |

### Example Query

```json
{
  "vin": "5YJSA1E26MF123456"
}
```

### Sample Responses

#### 200 (Active Recalls Found)

```json
{
  "data": {
    "vin": "5YJSA1E26MF123456",
    "make": "TESLA",
    "model": "MODEL S",
    "modelYear": "2021",
    "recallsCount": 2,
    "hasRecalls": true,
    "recalls": [
      {
        "campaignNumber": "21V001000",
        "component": "FORWARD COLLISION AVOIDANCE",
        "summary": "The forward-facing cameras may experience intermittent communication loss.",
        "consequence": "Intermittent camera communication may disable safety assist features, increasing crash risk.",
        "remedy": "The manufacturer will inspect and deploy an over-the-air firmware update free of charge.",
        "reportReceivedDate": "2021-01-15"
      },
      {
        "campaignNumber": "21V002000",
        "component": "SEAT BELTS:FRONT:RETRACTOR",
        "summary": "Front row seat belt shoulder anchors may not have been secured properly during assembly.",
        "consequence": "An unanchored seat belt may not adequately restrain an occupant in a collision.",
        "remedy": "Dealers will inspect and tighten the anchor fasteners to proper torque specification.",
        "reportReceivedDate": "2021-06-20"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No Open Recalls)

```json
{
  "data": {
    "vin": "1HGCR2F83HA000000",
    "make": "HONDA",
    "model": "ACCORD",
    "modelYear": "2017",
    "recallsCount": 0,
    "hasRecalls": false,
    "recalls": []
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either vin or the combination of (make, model, modelYear) must be provided."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official vehicle safety authority service is temporarily unavailable. Please retry shortly."
}
```

**미국 차량 안전 리콜 API**는 공식 연방 차량 안전 기록을 조회하여 미국 도로에서 운행되는 자동차에 영향을 주는 진행 중인 안전 캠페인, 미완료 결함 시정 조치, 제조사 리콜을 가져옵니다.

고유한 17자리 차량 식별 번호(VIN)로 개별 차량을 확인하든, 제조사, 모델, 연식으로 상용 차량 전체를 점검하든, 이 엔드포인트는 결함 요약, 위험 결과, 시정 조치, 캠페인 식별 번호를 공식 차량 안전 당국에서 직접 제공합니다.

---

## API 참조

### 참고

- **연방 안전 기준:** 리콜 캠페인은 Federal Motor Vehicle Safety Standards(FMVSS)에 따라 공식 차량 안전 당국이 조율한 공식 결함 판정과 안전 통지를 반영합니다.
- **차량 관리 및 보험 인수:** 보험사, 자동차 대출 기관, 차량 관리자는 리스 승인이나 상업용 보험 증권 발급 전에 긴급 수리가 필요한 차량을 파악하기 위해 이 엔드포인트를 활용합니다.
- **시정 비용 면제:** 미국 연방법에 따라 안전 리콜 수리는 차량 소유 이력이나 보증 상태와 관계없이 해당 브랜드의 공식 딜러에서 무상으로 진행됩니다.

---

## 샌드박스 테스트

샌드박스 모드에서 다음 테스트 매개변수를 사용하면 운영 크레딧을 소모하지 않고 각 응답 시나리오를 시뮬레이션할 수 있습니다:

| 시나리오 | 전달할 매개변수 | 예상 HTTP 상태 및 결과 |
| :--- | :--- | :--- |
| **리콜 대상 차량(17자리 VIN 기준)** | `vin: "5YJSA1E26MF123456"` | `200 OK` — `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"`, `recallsCount: 2`, `hasRecalls: true` |
| **리콜 대상 차량(제조사/모델/연식 기준)** | `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"` | `200 OK` — `recallsCount: 2`, `hasRecalls: true`, 리콜 캠페인 전체 세부 정보 |
| **VIN을 찾을 수 없음** | `vin: "00000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **매개변수 누락** | `vin`과 `make`/`model`/`modelYear` 생략 | `409 Conflict` — `code: "MissingParameter"` |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/usa/vehicle/recalls
```

- 쿼리 매개변수: `vin`, `make`, `model`, `modelYear`
