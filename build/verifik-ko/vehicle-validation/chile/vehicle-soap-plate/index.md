# 🇨🇱 칠레 — 차량 SOAP (번호판)

> 번호판만으로 칠레 차량 SOAP를 조회합니다. 중첩된 soap/vehicle 객체와 상태, 보험사, 소유자, 유효기간을 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/chile/vehicle-soap-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle-soap-plate`

번호판(plate)만으로 조회합니다. soap의 status, insuranceCompany, ownerName, validFrom, validTo 및 vehicle의 brand, model, year 등이 포함됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 칠레 번호판(Patente), 4–6자 영숫자. Example: `HTRT86`. |

### Example Query

```json
{
  "plate": "HTRT86"
}
```

### Sample Responses

#### 200 SOAP 발견

```json
{
  "data": {
    "plate": "HTRT86",
    "message": "",
    "soap": {
      "status": "CERTIFICADO VALIDO",
      "policyNumber": "94596506",
      "insuranceCompany": "MUTUAL DE SEGUROS DE CHILE",
      "validFrom": "01/04/2026",
      "validTo": "31/03/2027",
      "folioNumber": "FOL789",
      "ownerName": "JUAN PEREZ LOPEZ",
      "ownerRut": "12.345.678-9",
      "premium": "$50.000"
    },
    "vehicle": {
      "brand": "MITSUBISHI",
      "model": "L200 KATANA 2.4",
      "year": "2016",
      "type": "CAMIONETA",
      "engineNumber": "ENG123456"
    }
  },
  "signature": {
    "dateTime": "July 7, 2026 11:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 활성 SOAP 없음

```json
{
  "data": {
    "plate": "CSXZ27",
    "message": "No_active_SOAP_certificate_found_for_this_plate",
    "soap": {},
    "vehicle": {
      "brand": "MAHINDRA",
      "model": "PIK UP",
      "year": "2011",
      "type": "",
      "engineNumber": ""
    }
  },
  "signature": {
    "dateTime": "July 7, 2026 11:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Vehicle_not_found_for_this_plate"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

**번호판만**으로 칠레 **SOAP**(*Seguro Obligatorio de Accidentes Personales*)를 조회합니다. Boostr로 SOAP를 조회하고, 증권 번호가 있으면 AACH로 보강하며, SOAP가 없으면 Carvuk에서 차량 속성을 반환합니다.

소스가 응답할 때 **중첩** 페이로드:

- **`plate`** — 칠레 번호판(Patente), **4–6**자 영숫자
- **`message`** — SOAP 발견 시 빈 값; 활성 SOAP 없이 차량만 있으면 `No_active_SOAP_certificate_found_for_this_plate`
- **`soap`** — 발견 시: **`status`**, **`policyNumber`**, **`insuranceCompany`**, **`validFrom`**, **`validTo`**, **`folioNumber`**, **`ownerName`**, **`ownerRut`**, **`premium`**
- **`vehicle`** — **`brand`**, **`model`**, **`year`**, **`type`**, **`engineNumber`**
- Verifik **서명** 응답

번호판만 알려진 **보험 컴플라이언스**, **플릿 온보딩**, **클레임**에 사용합니다.

### 참고

- **활성 SOAP 없음**은 **HTTP 200**과 빈 **`soap`**, **`message: No_active_SOAP_certificate_found_for_this_plate`** — 404가 아닙니다.
- **Live 번호판:** `CLTK27`, `HTRT86`, `RRWX51`, `THHV64`, `CSXZ52`, `CSXZ57`는 활성 SOAP; `CSXZ27`는 SOAP 없이 차량만.
- **샌드박스:** **`BBCC12`**–**`BBCC21`**, **`HTRT86`**는 안정적 중첩 프로필; **`ERR404`** → **404**.
- 번호판+증권 조회는 [차량 SOAP (번호판+증권)](/verifik-ko/vehicle-validation/chile/vehicle-soap) 참조.
- 레지스트리 **가용성**은 환경에 따라 다르며 **409** 타임아웃 가능.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle-soap-plate
```

- Query params: `plate`
