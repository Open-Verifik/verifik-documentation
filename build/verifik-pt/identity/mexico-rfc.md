# México — RFC e conformidade fiscal (`CURP ↔ RFC`)

> Obtenha e valide o RFC oficial do SAT mexicano (Registro Federal de Contribuyentes), a homoclave, a resolução reversa de CURP e a triagem de conformidade dos artigos 69 / 69-B do SAT com a API de KYC e KYB da Verifik.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/mexico-rfc/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/rfc`

Obtenha e valide o RFC oficial do SAT mexicano (Registro Federal de Contribuyentes), a homoclave, a resolução reversa de CURP e a triagem de conformidade dos artigos 69 / 69-B do SAT. Também disponível pelo alias GET /v2/mx/sat/rfc.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | CURP mexicana (18 caracteres) ou RFC (12 caracteres para *Persona Moral*, 13 caracteres para *Persona Física*). Não diferencia maiúsculas de minúsculas. Example: `LOPE900501HDFGRN01` or `LOPE9005011A8`. |
| `documentType` | `string` | No | `Auto-detected` | Tipo de documento: CURP ou RFC. Se omitido, é inferido automaticamente pelo comprimento de documentNumber. Example: `CURP` / `RFC`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP"
}
```

### Sample Responses

#### 200 (Persona Física — Clean)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "rfc": "LOPE9005011A8",
    "homoclave": "1A8",
    "personType": "FISICA",
    "checkDigitValid": true,
    "firstName": "ANA",
    "lastName": "LOPEZ RUIZ",
    "fullName": "ANA LOPEZ RUIZ",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "RUIZ",
    "dateOfBirth": "1990-05-01",
    "gender": "FEMENINO",
    "sex": "M",
    "state": "CIUDAD DE MEXICO",
    "stateCode": "DF",
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": false,
      "in69B": false,
      "status69B": null,
      "inArt69": false,
      "categoriesArt69": [],
      "records": []
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (RFC Lookup — Flagged in Art. 69 / 69-B)

```json
{
  "data": {
    "documentType": "RFC",
    "documentNumber": "AAA080808HL8",
    "curp": null,
    "rfc": "AAA080808HL8",
    "homoclave": "HL8",
    "personType": "MORAL",
    "checkDigitValid": true,
    "firstName": null,
    "lastName": null,
    "fullName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
    "paternalSurname": null,
    "maternalSurname": null,
    "dateOfBirth": null,
    "incorporationDate": "2008-08-08",
    "gender": null,
    "sex": null,
    "state": null,
    "stateCode": null,
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": true,
      "in69B": true,
      "status69B": "Definitivo",
      "inArt69": false,
      "categoriesArt69": [],
      "records": [
        {
          "listType": "69B",
          "taxpayerName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
          "personType": "MORAL",
          "situation": "Definitivo",
          "presumptionSatNotice": "500-05-2016-39369 de fecha 01 de diciembre de 2016",
          "presumptionSatDate": "03/01/2017",
          "presumptionDofDate": "09/01/2017",
          "definitiveSatNotice": "500-05-2017-16236 de fecha 22 de mayo de 2017",
          "definitiveSatDate": "22/06/2017",
          "definitiveDofDate": "10/07/2017"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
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

#### 409 (Invalid Format)

```json
{
  "code": "InvalidRfc",
  "message": "Invalid RFC format. Must be a valid 12-character (Persona Moral) or 13-character (Persona Física) Mexican RFC."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

A **API de RFC do México** da Verifik permite a resolução bidirecional e a verificação de conformidade fiscal entre uma **CURP** mexicana (*Clave Única de Registro de Población*) e um **RFC** oficial (*Registro Federal de Contribuyentes*):

- **Resolução direta (`CURP → RFC`)**: envie uma CURP de 18 caracteres para obter o nome completo validado do cidadão, o perfil demográfico, o RFC de 13 caracteres, a homoclave de 3 caracteres e a situação de conformidade fiscal.
- **Resolução reversa (`RFC → CURP`) e consulta de entidade**: envie um **RFC de Persona Física** de 13 caracteres ou um **RFC de Persona Moral** de 12 caracteres para validar a estrutura oficial e o dígito verificador, obter a CURP de 18 caracteres e o registro demográfico completo do cidadão (para pessoas físicas) ou consultar o perfil da entidade registrada e sua situação de conformidade fiscal.
- **Triagem oficial de conformidade fiscal (artigos 69 e 69-B)**: cada consulta verifica automaticamente o RFC nos registros oficiais de conformidade fiscal (incluindo as listas de operações simuladas do artigo 69-B e as listas do artigo 69 de créditos fiscais firmes, exigíveis, não localizados, com sentença condenatória e cancelados).

---

## O que esta API valida?

- **`CURP ↔ RFC` bidirecional e homoclave**: obtém o RFC ativo de 13 caracteres e a homoclave de 3 caracteres a partir de uma CURP, ou resolve de forma reversa a `curp` de 18 caracteres e a identidade demográfica a partir de um RFC de 13 caracteres.
- **Verificação estrutural e do dígito verificador módulo 11**: valida RFCs de 12 caracteres (*Persona Moral*) e de 13 caracteres (*Persona Física*) conforme o algoritmo oficial de verificação módulo 11 do Anexo III (`checkDigitValid`, `personType`).
- **Confirmação demográfica e de nome**: retorna o nome legal registrado, separado em `firstName`, `paternalSurname`, `maternalSurname`, `dateOfBirth` (ou `incorporationDate` para pessoas jurídicas), `gender` e `state`.
- **Conformidade fiscal e triagem em listas restritivas (`satCompliance`)**: verifica o RFC nos registros oficiais do artigo 69-B (*Presuntos*, *Definitivos*, *Desvirtuados*, *Sentencia Favorable*) e do artigo 69 (*Créditos Firmes*, *Exigibles*, *No Localizados*, *Sentencias*, *Cancelados*).
- **Assinatura criptográfica**: inclui uma assinatura criptográfica da Verifik com data e hora, que certifica a origem e a integridade.

---

## Campos da resposta

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `documentType` | string | Tipo de documento de entrada, solicitado ou detectado automaticamente (`"CURP"` ou `"RFC"`). |
| `documentNumber` | string | Identificador de entrada normalizado em maiúsculas (`CURP` ou `RFC`). |
| `curp` | string \| null | CURP de 18 caracteres do cidadão (presente para *Personas Físicas* tanto na consulta por CURP quanto na resolução reversa a partir de um RFC de 13 caracteres). |
| `rfc` | string | RFC mexicano completo de 12 caracteres (*Persona Moral*) ou de 13 caracteres (*Persona Física*). |
| `homoclave` | string | Homoclave oficial do SAT de 3 caracteres (2 caracteres de homonímia + 1 dígito verificador). |
| `personType` | string | `"FISICA"` (RFC de pessoa física com 13 caracteres) ou `"MORAL"` (RFC de empresa com 12 caracteres). |
| `checkDigitValid` | boolean | Indica se o último caractere corresponde ao dígito verificador oficial módulo 11 do Anexo III do SAT. |
| `firstName` | string \| null | Nome(s) próprio(s) de *Personas Físicas*. |
| `paternalSurname` | string \| null | Primeiro sobrenome (*apellido paterno*) de *Personas Físicas*. |
| `maternalSurname` | string \| null | Segundo sobrenome (*apellido materno*) de *Personas Físicas*. |
| `fullName` | string | Nome legal completo (*Persona Física*) ou razão social (*Razón Social* para *Persona Moral*). |
| `dateOfBirth` | string \| null | Data de nascimento no formato `YYYY-MM-DD` (*Personas Físicas*). |
| `incorporationDate` | string \| null | Data de constituição no formato `YYYY-MM-DD` (*Personas Morales*, ao consultar um RFC de 12 caracteres). |
| `state` / `stateCode` | string \| null | Nome da entidade federativa mexicana e código RENAPO de 2 letras. |
| `satCompliance` | object | Resumo oficial de conformidade fiscal do SAT, artigos 69 e 69-B (`isFlagged`, `in69B`, `status69B`, `inArt69`, `categoriesArt69`, `records`). |

---

## Preços

| Código do endpoint | URL do endpoint | Preço por consulta bem-sucedida |
| --- | --- | --- |
| `mexico_api_rfc_lookup` | `GET /v2/mx/rfc` | **$0.30 USD** |

*Observação: assim como nos demais endpoints de identidade do México (`/v2/mx/curp`, `/v2/mx/cedula-profesional`), consultas sem sucesso (como 404 ou 409) não consomem créditos.*

---

## Sandbox e testes

Ao testar no **ambiente sandbox** (`mode: sandbox`), nenhum crédito real é descontado e dados fictícios determinísticos são retornados:

- **Perfil de sucesso com CURP**: use `documentNumber=LOPE900501HDFGRN01&documentType=CURP`. Retorna a pessoa de teste `ANA LOPEZ RUIZ` com RFC `LOPE9005011A8`, `homoclave: "1A8"` e `satCompliance` sem pendências.
- **Perfil de sucesso com RFC**: use `documentNumber=LOPE9005011A8&documentType=RFC` (ou qualquer RFC válido de 12/13 caracteres). Retorna campos determinísticos de identidade e `satCompliance`.
- **Gatilho de 404**: use `documentNumber=LOPE900404HDFNTF01` (CURP) ou `documentNumber=LOPE900404NTF` (RFC). Retorna HTTP 404 `Record not found.`.

---

## Casos de uso comuns

- **KYC e cadastro fiscal bidirecionais**: colete tanto a CURP quanto o RFC oficial do SAT, independentemente de o usuário informar a CURP ou o RFC.
- **Triagem KYB de fornecedores (artigo 69-B, EFOS)**: verifique automaticamente fornecedores e contrapartes nas listas oficiais do SAT do artigo 69-B (*Empresas que Facturan Operaciones Simuladas*) e de devedores fiscais do artigo 69 antes de emitir pagamentos ou deduzir faturas CFDI.
- **Conformidade de faturamento CFDI e fintech**: valide se o RFC de 12 ou 13 caracteres do cliente tem dígito verificador válido e corresponde ao nome legal antes de emitir faturas eletrônicas.
- **Validação de folha de pagamento e RH**: verifique se os funcionários recém-contratados têm RFC ativo e registros demográficos consistentes.

---

## Endpoints relacionados

- [🇲🇽 México — CURP](/verifik-pt/identity/mexico): validação demográfica completa por CURP.
- [🇲🇽 México — Licença profissional](/verifik-pt/identity/mexico-cedula-profesional): consulte diplomas universitários e licenças profissionais oficiais.
- [🇲🇽 México — Validação de INE](/verifik-pt/identity/mexico-ine): valide credenciais oficiais de eleitor do México.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/mx/rfc
```

- Parâmetros de consulta: `documentNumber`, `documentType`
