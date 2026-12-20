# RUNT — 번호판별 차량 소유자

> 번호판만으로 콜롬비아 차량과 소유권 기록을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/runt-vehicle-owners/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/propietarios`

응답에는 plate, brand, line, model과 owners 배열이 포함됩니다. 소유자별 신원, 소유 기간, 금융, 담보 및 등록 정보가 있는 경우 함께 반환됩니다. GET /v2/co/runt/vehiculo/owners는 같은 핸들러의 레거시 별칭이며, 새 연동은 propietarios를 사용해야 합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 5~9자의 영문자와 숫자로 구성된 콜롬비아 번호판입니다. Example: `CRL299`. |

### Example Query

```json
{
  "plate": "CRL299"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CRL299",
    "brand": "CHEVROLET",
    "line": "CRUZE",
    "model": "2012",
    "owners": [
      {
        "documentIssueDate": null,
        "documentNumber": "********",
        "documentType": "CC",
        "entity": "ENTIDAD FINANCIERA",
        "financingTime": 42.03,
        "financingType": "Prenda",
        "firstName": "OWNER",
        "fullName": "OWNER EXAMPLE",
        "lastName": "EXAMPLE",
        "ownerId": 10000001,
        "ownershipDuration": {
          "days": 23,
          "months": 6,
          "years": 8
        },
        "ownershipEndDate": "2020-02-13T05:00:00.000+0000",
        "ownershipStartDate": "2011-07-21T05:00:00.000+0000",
        "pledge": "Prenda levantada",
        "registraduriaStatus": null,
        "vehicleRegistryNumber": "15514772"
      }
    ]
  },
  "signature": {
    "dateTime": "September 8, 2026 11:00 PM",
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

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

번호판만으로 콜롬비아 차량의 기본 정보와 소유권 기록을 조회합니다. 소유권 확인, 차량 등록 절차 및 차량 실사에 사용할 수 있습니다.

### 참고

- AppFeature 코드는 **`colombia_api_runt_owners`**입니다.
- 샌드박스에서는 **`CRL299`**를 사용하세요.
- 사용할 수 없는 소유자 필드는 `null`일 수 있으며 `owners`에는 여러 과거 기록이 포함될 수 있습니다.
- **`GET /v2/co/runt/vehiculo/owners`**는 같은 엔드포인트의 레거시 별칭이며 결과나 과금은 바뀌지 않습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

- Query params: `plate`
