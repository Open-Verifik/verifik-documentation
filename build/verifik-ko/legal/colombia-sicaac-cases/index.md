# 콜롬비아 — 소송 전 조정 및 개인 지급불능

> 문서 번호로 콜롬비아의 소송 전 조정 기록과 개인 도산 신청 내역을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-sicaac-cases/

Verifik은 콜롬비아의 공식 법정 분쟁 해결 및 개인 도산 등록부에 직접 접근할 수 있게 해 줍니다. 콜롬비아 법(Ley 640 및 Ley 2220)에 따라 재판 외 조정은 민사, 상사, 노동 소송을 법원에 제기하기 전에 반드시 거쳐야 하는 법적 선행 요건(*requisito de procedibilidad*)입니다.

이 API는 **사기 예방을 위한 조기 경보 신호**를 제공하여, 상업 분쟁과 도산 신청이 법원 기록(Rama Judicial)이나 신용평가기관에 나타나기 **60~120일 전에** 감지합니다.

---

## 1. 소송 전 조정 사건

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/sicaac/cases
```

*별칭 경로:* `GET https://api.verifik.co/v2/co/legal/prelitigation`

### 헤더

| 이름          | 값              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| 인가 | `Bearer <token>`   |

### 쿼리 매개변수

| 매개변수 | 유형 | 필수 | 설명 |
| :--- | :--- | :--- | :--- |
| `documentType` | string | No | 문서 유형: `CC`(기본값), `CE`, `TI`, `RC`, `PAS`, `NIT`, `NIE`, `PPT`. |
| `documentNumber` | string | **예** | 문서 번호(예: `75086330` 또는 `900123456`). |

### 응답 예시

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "CONCILIACION",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "asConvocado": 1,
      "asConvocante": 0,
      "riskLevel": "HIGH"
    },
    "cases": [
      {
        "caseType": "CONCILIACION",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "CONVOCADO",
        "filingDate": "2016-06-17",
        "isInsolvencyCenter": true
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 2. 개인 지급불능 등록부(*Persona Natural No Comerciante*)

개인이 콜롬비아 일반절차법 제4편(Ley 1564 / Ley 2220)에 따라 도산 회생 또는 청산을 신청했는지 확인합니다.

### 엔드포인트

```http
GET https://api.verifik.co/v2/co/sicaac/insolvency
```

*별칭 경로:* `GET https://api.verifik.co/v2/co/legal/insolvency`

### 응답 예시

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "INSOLVENCIA",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "insolvencyStatus": "EN_TRAMITE",
      "riskLevel": "CRITICAL"
    },
    "cases": [
      {
        "caseType": "INSOLVENCIA_PERSONA_NATURAL",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "DEUDOR",
        "filingDate": "2016-06-17",
        "status": "EN_TRAMITE"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 샌드박스 테스트

샌드박스 모드에서 결과가 고정된 다음 모의 프로필로 테스트하세요:

| 문서 번호 | 유형 | 예상 동작 |
| :--- | :--- | :--- |
| `75086330` | `CC` | `CONVOCADO`로서 진행 중인 분쟁 기록(고위험) / 진행 중인 지급불능(심각). |
| `10254228` | `CC` | `CONVOCANTE`로서의 조정 기록(저위험). |
| `900123456` | `NIT` | 기업 상사 조정 사건(중위험). |
| `12345678` | `CC` | 해당 기록 없음(`hasRecords: false`, `totalCases: 0`). |
