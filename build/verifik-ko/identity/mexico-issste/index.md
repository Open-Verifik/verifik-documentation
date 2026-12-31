# 멕시코 — ISSSTE 사회보장 가입 정보

> CURP로 멕시코 공공 부문 사회보장(ISSSTE) 가입 여부와 공식 미가입 증명서를 확인합니다. 근로 상태, 공식 folio, 증명서 UUID, 디지털 인장이 포함됩니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/mexico-issste/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/issste/affiliation`

CURP로 멕시코 공공 부문 사회보장(ISSSTE) 가입 여부와 공식 미가입 증명서를 확인합니다. 근로 상태, 공식 folio, 증명서 UUID, 디지털 인장이 포함됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 멕시코 CURP(18자). 대소문자를 구분하지 않습니다. Example: `LOPE900501HDFGRN01`. |
| `documentType` | `string` | No | `CURP` | 문서 유형. 허용 값: CURP. Values: `CURP`. |
| `includePdf` | `boolean` | No | `false` | 디지털 서명된 공식 PDF 증명서를 Base64로 인코딩하여 certificate.pdfBase64에 반환할지 여부. Example: `true`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP",
  "includePdf": true
}
```

### Sample Responses

#### 200 (Inactive / Non-affiliated)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "GARCIA",
    "dateOfBirth": "1990-05-01",
    "sex": "M",
    "gender": "MUJER",
    "affiliationStatus": "INACTIVO",
    "affiliationStatusDescription": "El ciudadano cuenta con registro previo en el ISSSTE pero se encuentra actualmente inactivo (sin relación laboral vigente en el sector público federal).",
    "certificate": {
      "institution": "Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado",
      "certificateType": "Constancia de acreditación de no afiliación",
      "folio": "082603377",
      "uuid": "1E031D08-A497-4A4B-B273-C8157CC8100C",
      "issuedAt": "29/10/2026 11:38:02 p. m.",
      "digitalSeal": "RCTlkw4xRsjDNzt0AO+/XXv6rWi2sAuzvNpALi7RCcIZ9qJOPOJRcAORXY/2VNtNcxYiE9IfL8KFHiKTYRQmqfQexN2hmQfUSaZVstY7W/2assOHy5L8DA1sK73Qd+ax51CZMbBnoxd8UGWe0r53koHTS2g0jkzf7yE+BQN58qg="
    }
  },
  "signature": {
    "dateTime": "October 30, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing / Invalid Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik의 **멕시코 ISSSTE 가입 API**를 사용하면 조직, 고용주, 규정 준수 팀이 18자리 **CURP**(*Clave Única de Registro de Población*)로 국민의 공공 부문 사회보장 가입 상태를 확인하고 공식 미가입 증명서를 바로 조회할 수 있습니다:

- **근로 상태 확인**: 연방 공공 부문 사회보장 등록부에서 해당 개인이 현재 활성(*ACTIVO*), 과거 기록이 있는 비활성(*INACTIVO*), 또는 미확인(*NO LOCALIZADO*) 상태인지 판별합니다.
- **인증된 디지털 정보**: 바코드 folio 번호, 고유 식별자(UUID), 발급 시각, 암호화 디지털 인장 등 공식 증명서 메타데이터를 추출합니다.
- **서명된 공식 PDF 문서**: 요청 시(`includePdf=true`) 디지털 서명된 공식 PDF 증명서(*Constancia de Acreditación de No Afiliación*)를 생성하고 Base64로 인코딩하여 다운로드합니다.
- **연방 인적 사항 검증**: 국민의 공식 법적 이름을 검증하고 `firstName`, `paternalSurname`, `maternalSurname`, `dateOfBirth`, `sex`, `gender`로 나누어 반환합니다.

---

## 이 API는 무엇을 검증하나요?

- **가입 상태(`affiliationStatus`)**: 개인이 멕시코 정부와 현재 공공 부문 고용 관계에 있는지(`ACTIVO`), 과거 연방 공공 부문에서 근무했으나 현재는 비활성인지(`INACTIVO`), 등록된 납부 이력이 전혀 없는지(`NO LOCALIZADO`)를 알려 줍니다.
- **인적 사항 확인**: 국민의 신원을 확인하고 정규화된 인적 속성을 반환합니다: `firstName`, `lastName`, `paternalSurname`, `maternalSurname`, `dateOfBirth`(`YYYY-MM-DD`), `sex`, `gender`.
- **디지털 증명서 확인(`certificate`)**: 공식 증명서 정보를 반환합니다:
  - `folio`: 바코드 옆에 인쇄된 고유 등록 folio(예: `082611565`).
  - `uuid`: 증명 기록을 추적하는 공식 암호화 UUID.
  - `issuedAt`: 증명서가 생성된 정확한 날짜와 시간.
  - `digitalSeal`: 변조할 수 없는 법적 효력을 보장하는 base64 인코딩 공식 암호화 해시.
  - `pdfBase64`: (선택) 디지털 서명된 공식 PDF 증명서 전체.
- **Verifik 암호화 서명**: 모든 응답에 Verifik이 서명하여 출처와 타임스탬프의 무결성을 인증합니다.

---

## API 참조

### 참고

- 이 엔드포인트의 시작 가격은 **`0.50` 크레딧**입니다.
- 404(기록 없음) 또는 409(검증 오류)를 반환하는 조회는 크레딧을 차감하지 않습니다.
- 디지털 서명된 전체 PDF 파일을 받으려면 쿼리 매개변수 `includePdf=true`를 전달하세요.

---

## 샌드박스 및 테스트

**샌드박스 환경**(`mode: sandbox`)에서 테스트할 때는 크레딧이 차감되지 않으며 항상 동일한 모의 데이터가 반환됩니다:

| 테스트 프로필 / 케이스 | 문서 번호 | 예상 결과 | 설명 |
| --- | --- | --- | --- |
| **표준 비활성 프로필** | `LOPE900501HDFGRN01` | `200 OK` | 유효한 테스트 인물 `MARIA ELENA LOPEZ GARCIA`, 상태 `INACTIVO`, 인증된 folio `082603377`. |
| **Base64 PDF 증명서 포함** | `LOPE900501HDFGRN01` (`includePdf=true`) | `200 OK` | 서명된 공식 증명서 PDF가 `certificate.pdfBase64`에 포함됩니다. |
| **테스트 프로필 2** | `PERJ900502HDFRRD02` | `200 OK` | 유효한 테스트 인물 `JOSE ANTONIO PEREZ RODRIGUEZ`. |
| **테스트 프로필 3** | `MARF900503HDFRNF03` | `200 OK` | 유효한 테스트 인물 `CARLA ISABEL MARTINEZ FERNANDEZ`. |
| **기록 없음(404)** | `LOPE900404HDFNTF01` | `404 Not Found` | 확인되지 않거나 존재하지 않는 CURP를 시뮬레이션합니다. |
| **잘못된 CURP 형식(409)** | `INVALID123` | `409 Conflict` | `MissingParameter` 또는 `InvalidDocumentFormat`을 반환합니다. |

---

## 일반적인 사용 사례

- **채용 온보딩 및 채용 전 규정 준수**: 민간 기업에 입사하는 지원자가 현직 공공 부문 직책이나 이해 충돌이 없는지 확인하세요.
- **학교 및 대학 등록**: 의료 보조금과 장학금에 필요한 공식 미가입 증명을 자동으로 발급받아 학생과 교직원 등록을 간소화하세요.
- **법률 및 사회보장 감사**: 근로 이력 신원 조회를 위해 디지털 인장과 바코드 folio 번호가 포함된 검증 가능한 감사 추적을 제공하세요.

---

## 관련 엔드포인트

- [🇲🇽 멕시코 — CURP](/verifik-ko/identity/mexico): CURP를 통한 종합 인적 정보 검증.
- [🇲🇽 멕시코 — RFC 및 세무 규정 준수](/verifik-ko/identity/mexico-rfc): 양방향 RFC 및 SAT 제69조 / 제69-B조 규정 준수 검증.
- [🇲🇽 멕시코 — 전문 면허](/verifik-ko/identity/mexico-cedula-profesional): 공식 대학 학위와 전문 면허를 조회합니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/mx/issste/affiliation
```

- 쿼리 매개변수: `documentNumber`, `documentType`, `includePdf`
