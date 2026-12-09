# 콜롬비아 — Registraduría(SCCRC) 시민 조회

> GET /v2/co/cedula/registraduria(Registraduría SCCRC 전용)로 문서 번호로 콜롬비아 출생 민사등록을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-cedula-registraduria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/registraduria`

POST도 동일합니다. GET은 아래 query parameters를 사용합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 반드시 CC |
| `documentNumber` | `string` | Yes | — | 콜롬비아 신분증 번호 Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "sexo": "FEMENINO",
    "serial": "0043721066",
    "oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "fecha": "29 DE DICIEMBRE DE 2009",
    "dateOfBirth": "29 DE DICIEMBRE DE 2009",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
  },
  "signature": {
    "dateTime": "July 22, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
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
  "message": "missing documentNumber"
}
```

**Registraduría Nacional del Estado Civil** (**SCCRC**)의 **출생 민사등록**(*registro civil de nacimiento*)을 콜롬비아 **cédula(CC)** 번호로 조회합니다.

[문서 기반 시민 조회](/identity-validation/colombia/colombian-citizen)(` /v2/co/cedula`)와 달리, 이 엔드포인트는 **Registraduría만** 사용하며 Procuraduría와 DIAN을 시도하지 않습니다.

## 반환 필드

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** (가능한 경우)
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- **서명된** Verifik 응답

## API 참조

## 기능

- SCCRC **문서 모드** 조회 (CC만)
- Procuraduría / DIAN 미사용
- 단일 레코드 응답
- **GET**과 **POST** 동일 핸들러

### 참고

- **`documentType`**은 **`CC`**여야 합니다.
- SCCRC 문서 검색은 [이름 조회](/identity-validation/colombia/colombian-citizen-by-name)가 성공해도 **404**를 반환할 수 있습니다.
- 일시적 장애는 **409** (`Endpoint_out_of_service`)로 나타날 수 있습니다.
- 관련: [문서 조회](/identity-validation/colombia/colombian-citizen), [이름 조회](/identity-validation/colombia/colombian-citizen-by-name), [시리얼 조회](/identity/colombia-registraduria-serial).

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

- Query params: `documentType`, `documentNumber`
