# Brasil — Profissional médico (CRM)

> Valide e consulte médicos brasileiros pelo número de registro no CRM e estado (UF) ou pelo nome completo, com validação cruzada opcional de CPF e data de nascimento.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/brazil-medical-professional/

### Endpoint

**GET** `https://api.verifik.co/v2/br/medical-professional`

*(Also available at alias https://api.verifik.co/v2/br/health-worker)*

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Defina como CRM ao consultar pelo número de registro no CRM. |
| `documentNumber` | `string` | No | — | Número de registro do médico no CRM (até 7 dígitos). Alias: crm. Example: `123456`. |
| `uf` | `string` | No | — | Sigla de 2 letras do estado brasileiro (AC, AL, AM, AP, BA, CE, DF, ES, GO, MA, MG, MS, MT, PA, PB, PE, PI, PR, RJ, RN, RO, RR, RS, SC, SE, SP, TO). |
| `cpf` | `string` | No | — | CPF brasileiro de 11 dígitos (com ou sem formatação) para validação cruzada com dateOfBirth. Example: `12345678909`. |
| `dateOfBirth` | `string` | No | — | Data de nascimento no formato DD/MM/YYYY para validação cruzada com cpf. Example: `15/05/1980`. |
| `fullName` | `string` | No | — | Nome completo do médico (mínimo de 3 caracteres). Example: `CARLOS EDUARDO SILVA`. |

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

Valida e obtém os dados de registro de médicos inscritos no Brasil nas 27 *Unidades Federativas* (`UF`). Você pode consultar por **número do CRM e estado (`uf`)** ou por **nome completo (`fullName`)**.

Ao consultar pelo número do CRM e `uf`, você também pode informar, opcionalmente, o `cpf` de 11 dígitos e a `dateOfBirth` (`DD/MM/YYYY`) do médico para validar se esses dados de identidade correspondem ao médico registrado (`identityValidated: true | false`).

## Referência da API

### Códigos de situação do registro (`statusCode` / `status`)

| Code | Rótulo da situação | `isActive` | Descrição |
| :---: | :--- | :---: | :--- |
| `A` | `Regular` | `true` | O médico está regularmente inscrito e autorizado a exercer a medicina. |
| `B` | `Suspensão parcial permanente` | `false` | Suspensão parcial permanente por condição incapacitante. |
| `C` | `Cassado` | `false` | Registro médico cassado após julgamento ético-profissional definitivo. |
| `E` | `Inoperante` | `false` | Inativo há mais de cinco anos ou com paradeiro desconhecido. |
| `F` | `Falecido` | `false` | Falecido. |
| `G` | `Sem o exercício da profissão na UF` | `false` | Não exerce no estado consultado (`UF`). |
| `I` | `Interdição cautelar - total` | `false` | Interdição cautelar total do exercício da medicina. |
| `J` | `Suspenso por ordem judicial - parcial` | `false` | Suspensão parcial por ordem judicial. |
| `L` | `Cancelado` | `false` | Registro cancelado a pedido do titular ou por prazo administrativo. |
| `M` | `Suspensão total temporária` | `false` | Suspensão total temporária por condição incapacitante. |
| `N` | `Interdição cautelar - parcial` | `false` | Interdição cautelar parcial. |
| `O` | `Suspenso por ordem judicial - total` | `false` | Suspensão total por ordem judicial. |
| `P` | `Aposentado` | `false` | Registro cancelado por aposentadoria. |
| `R` | `Suspensão temporária` | `false` | Suspensão temporária (até 30 dias) por processo disciplinar. |
| `S` | `Suspenso - total` | `false` | Suspensão total por condição incapacitante. |
| `T` | `Transferido` | `false` | Registro transferido para outro estado (`UF`). |
| `X` | `Suspenso - parcial` | `false` | Suspensão parcial por condição incapacitante. |

### Tipos de inscrição (`registrationTypeCode` / `registrationType`)

| Code | Tipo de registro |
| :---: | :--- |
| `P` | `Principal` |
| `S` | `Secundária` |
| `V` | `Provisória` |
| `T` | `Temporária` |
| `E` | `Estudante Médico Estrangeiro` |

### Dados de teste do sandbox

Use estes identificadores de teste determinísticos em ambientes sandbox:

| `documentNumber` (`crm`) | `uf` | `fullName` | Cenário |
| :--- | :---: | :--- | :--- |
| `123456` | `SP` | `CARLOS EDUARDO SILVA` | Médico ativo (`statusCode: "A"`, `status: "Regular"`, `isActive: true`, especialidades de Cardiologia e Clínica Médica). Envie `cpf=12345678909` e `dateOfBirth=15/05/1980` para obter `identityValidated: true`. |
| `654321` | `RJ` | `MARIANA COSTA OLIVEIRA` | Suspenso temporariamente (`statusCode: "R"`, `status: "Suspensão temporária"`, `isActive: false`). |
| `777777` | `MG` | `ROBERTO ALMEIDA SANTOS` | Aposentado (`statusCode: "P"`, `status: "Aposentado"`, `isActive: false`). |
| `999999` or `90040401` | `SP` | — | Retorna uma simulação de `404 NotFound`. |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/br/medical-professional
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `uf`, `cpf`, `dateOfBirth`, `fullName`
