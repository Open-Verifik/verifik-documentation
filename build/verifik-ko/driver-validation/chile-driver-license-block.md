# 🇨🇱 칠레 — 운전면허 정지 및 차단 등록부

> Canonical docs: https://docs.verifik.co/verifik-ko/driver-validation/chile-driver-license-block/
"@context": "https://schema.org",
	"@type": "TechArticle",
	headline: "칠레 운전면허 차단 및 정지 검증 | Registro Civil | Verifik API",
	description:
		"칠레 Registro Civil을 통해 운전면허 전국 차단 상태를 확인합니다. 면허 소지자 성명, 차단 여부, 사유 및 일자를 조회합니다.",
	articleSection: "API 문서",
	keywords: "칠레 운전면허 차단, Registro Civil, bloqueo licencia conducir, Verifik API, 차량 컴플라이언스",
	about: {
		"@type": "Thing",
		name: "운전면허 차단 검증 API"}};

# 🇨🇱 칠레 — 운전면허 정지 및 차단 등록부

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

칠레 Registro Civil 전국 운전면허 차단 등록부를 RUN으로 조회합니다. 운전면허 정지/차단 여부, 명의자 성명, 차단 사유 및 일자를 확인하여 차량 및 KYC 컴플라이언스를 보장합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 검증 번호(DV)가 포함된 칠레 RUN 번호. 마침표 및 하이픈은 선택 사항입니다(18.347.440-5 또는 18347440-5). 검증 번호는 올바른 Modulo 11 계산값이어야 합니다. |

### Example Query

```json
{
  "documentNumber": "18347440-5"
}
```

### Sample Responses

#### 200 (차단 없음)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (차단 기록 있음)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (기록 없음)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (검증 번호 불일치)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (검증 번호 누락)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

**Servicio de Registro Civil e Identificación**의 전국 운전면허 차단 등록부를 RUN 번호로 조회합니다.

단일 코뮌만 지원하는 지자체 포털과 달리, 본 엔드포인트는 칠레 전역의 법원 및 행정 기관에서 명령한 운전면허 정지 및 차단에 대한 **전국 단위 커버리지**를 제공합니다.

## 주요 기능

- **전국 등록부 조회**: 칠레 Servicio de Registro Civil e Identificación 공식 데이터.
- **면허 정지 및 차단 여부 즉시 확인**: `hasBlock: true/false`로 신속 판별.
- **명의자 성명 검증**: 운전면허 자격에 등록된 공식 법적 성명 반환.
- **차단 메타데이터**: 법원 명령 일자, 정지 유형 및 사유 상세 제공.
- **Modulo 11 검증 보호**: 오타 입력 시 사전 감지하여 불필요한 크레딧 차감 방지.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Query params: `documentNumber`
