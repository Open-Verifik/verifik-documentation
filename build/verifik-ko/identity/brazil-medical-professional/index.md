# 브라질 — 의료 전문인(CRM)

> CRM 등록 번호와 주(UF) 또는 전체 이름으로 브라질 의료 전문가를 검증하고 조회하며, CPF와 생년월일을 선택적으로 교차 검증할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/brazil-medical-professional/

### Endpoint

**GET** `https://api.verifik.co/v2/br/medical-professional`

CRM 등록 번호와 주(UF) 또는 전체 이름으로 브라질 의료 전문가를 검증하고 조회하며, CPF와 생년월일을 선택적으로 교차 검증할 수 있습니다. 별칭 GET /v2/br/health-worker로도 사용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | CRM 등록 번호로 조회할 때는 CRM으로 설정하세요. |
| `documentNumber` | `string` | No | — | 의사의 CRM 등록 번호(최대 7자리). 별칭: crm. Example: `123456`. |
| `uf` | `string` | No | — | 브라질 주의 2자리 문자 코드(AC, AL, AM, AP, BA, CE, DF, ES, GO, MA, MG, MS, MT, PA, PB, PE, PI, PR, RJ, RN, RO, RR, RS, SC, SE, SP, TO). |
| `cpf` | `string` | No | — | dateOfBirth와 교차 검증할 11자리 브라질 CPF(서식 유무 무관). Example: `12345678909`. |
| `dateOfBirth` | `string` | No | — | cpf와 교차 검증할 DD/MM/YYYY 형식의 생년월일. Example: `15/05/1980`. |
| `fullName` | `string` | No | — | 의사의 전체 이름(최소 3자). Example: `CARLOS EDUARDO SILVA`. |

### Example Query

```json
{
  "documentType": "CRM",
  "documentNumber": "123456",
  "uf": "SP",
  "cpf": "12345678909",
  "dateOfBirth": "15/05/1980",
  "fullName": "CARLOS EDUARDO SILVA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "CARLOS",
      "EDUARDO",
      "SILVA"
    ],
    "cpf": null,
    "crm": "123456",
    "dateOfBirth": null,
    "documentNumber": "123456",
    "documentType": "CRM",
    "firstName": "CARLOS",
    "fullName": "CARLOS EDUARDO SILVA",
    "identityValidated": null,
    "isActive": true,
    "isHealthWorker": true,
    "lastName": "EDUARDO SILVA",
    "licenses": [
      {
        "crm": "123456",
        "fullName": "CARLOS EDUARDO SILVA",
        "isActive": true,
        "registrationType": "Principal",
        "registrationTypeCode": "P",
        "specialties": [
          {
            "name": "CARDIOLOGIA",
            "raw": "CARDIOLOGIA - RQE Nº: 45120",
            "rqe": "45120"
          },
          {
            "name": "CLÍNICA MÉDICA",
            "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
            "rqe": "32110"
          }
        ],
        "status": "Regular",
        "statusCode": "A",
        "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
        "uf": "SP",
        "updatedAtDate": "01/11/2026"
      }
    ],
    "matchMethod": "crm_uf",
    "registrationType": "Principal",
    "registrationTypeCode": "P",
    "specialties": [
      {
        "name": "CARDIOLOGIA",
        "raw": "CARDIOLOGIA - RQE Nº: 45120",
        "rqe": "45120"
      },
      {
        "name": "CLÍNICA MÉDICA",
        "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
        "rqe": "32110"
      }
    ],
    "status": "Regular",
    "statusCode": "A",
    "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
    "uf": "SP",
    "updatedAtDate": "01/11/2026"
  },
  "signature": {
    "dateTime": "November 4, 2026 6:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "Either (documentNumber/crm and uf) or fullName is required."
}
```

브라질 27개 주 관할(*Unidades Federativas* — `UF`)에 등록된 의사의 등록 정보를 검증하고 조회합니다. **CRM 번호와 주(`uf`)** 또는 **전체 이름(`fullName`)** 으로 조회할 수 있습니다.

CRM 번호와 `uf`로 조회할 때 의사의 11자리 `cpf`와 `dateOfBirth`(`DD/MM/YYYY`)를 선택적으로 제공하여 해당 신원 정보가 등록된 의사와 일치하는지 교차 검증할 수 있습니다(`identityValidated: true | false`).

## API 참조

### 등록 상태 코드(`statusCode` / `status`)

| Code | 상태 라벨 | `isActive` | 설명 |
| :---: | :--- | :---: | :--- |
| `A` | `Regular` | `true` | 의사가 정상적으로 등록되어 있으며 진료 자격이 있습니다. |
| `B` | `Suspensão parcial permanente` | `false` | 장애 상태로 인한 영구 부분 정지. |
| `C` | `Cassado` | `false` | 최종 윤리·직업 심판에 따라 의사 면허가 취소됨. |
| `E` | `Inoperante` | `false` | 5년 넘게 비활동 상태이거나 소재 불명. |
| `F` | `Falecido` | `false` | 사망. |
| `G` | `Sem o exercício da profissão na UF` | `false` | 조회한 주(`UF`)에서 진료하지 않음. |
| `I` | `Interdição cautelar - total` | `false` | 의료 행위에 대한 예방적 전면 금지. |
| `J` | `Suspenso por ordem judicial - parcial` | `false` | 법원 명령에 따른 부분 정지. |
| `L` | `Cancelado` | `false` | 본인 요청 또는 행정 기한에 따라 등록 취소. |
| `M` | `Suspensão total temporária` | `false` | 장애 상태로 인한 일시적 전면 정지. |
| `N` | `Interdição cautelar - parcial` | `false` | 예방적 부분 업무 금지. |
| `O` | `Suspenso por ordem judicial - total` | `false` | 법원 명령에 따른 전면 정지. |
| `P` | `Aposentado` | `false` | 은퇴로 인한 등록 취소. |
| `R` | `Suspensão temporária` | `false` | 징계 절차에 따른 일시 정지(최대 30일). |
| `S` | `Suspenso - total` | `false` | 장애 상태로 인한 전면 정지. |
| `T` | `Transferido` | `false` | 다른 주(`UF`)로 등록 이전. |
| `X` | `Suspenso - parcial` | `false` | 장애 상태로 인한 부분 정지. |

### 등록 유형(`registrationTypeCode` / `registrationType`)

| Code | 등록 유형 |
| :---: | :--- |
| `P` | `Principal` |
| `S` | `Secundária` |
| `V` | `Provisória` |
| `T` | `Temporária` |
| `E` | `Estudante Médico Estrangeiro` |

### 샌드박스 테스트 데이터

샌드박스 환경에서 다음 결정론적 테스트 식별자를 사용하세요:

| `documentNumber` (`crm`) | `uf` | `fullName` | 시나리오 |
| :--- | :---: | :--- | :--- |
| `123456` | `SP` | `CARLOS EDUARDO SILVA` | 활동 중인 의사(`statusCode: "A"`, `status: "Regular"`, `isActive: true`, 심장내과 및 내과 전문). `identityValidated: true`를 받으려면 `cpf=12345678909`와 `dateOfBirth=15/05/1980`을 전달하세요. |
| `654321` | `RJ` | `MARIANA COSTA OLIVEIRA` | 일시 정지(`statusCode: "R"`, `status: "Suspensão temporária"`, `isActive: false`). |
| `777777` | `MG` | `ROBERTO ALMEIDA SANTOS` | 은퇴(`statusCode: "P"`, `status: "Aposentado"`, `isActive: false`). |
| `999999` or `90040401` | `SP` | — | `404 NotFound` 시뮬레이션을 반환합니다. |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/br/medical-professional
```

- 쿼리 매개변수: `documentType`, `documentNumber`, `uf`, `cpf`, `dateOfBirth`, `fullName`
