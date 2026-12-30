# Reino Unido — Consulta de empresas

> Consulte e verifique empresas britânicas, diretores, situação, LEI e avisos públicos no registro empresarial oficial.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/uk-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/gb/company`

Consulte o registro empresarial oficial do Reino Unido pelo número de registro da empresa ou pela razão social.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `companyNumber` | `string` | Conditional | — | Número alfanumérico de registro de empresa do Reino Unido com 8 caracteres (ex.: 00048839, SC123456, NI123456). Obrigatório se companyName for omitido. |
| `companyName` | `string` | Conditional | — | Razão social registrada (ex.: BARCLAYS PLC). Obrigatória se companyNumber for omitido. |

### Example Query

```json
{
  "companyNumber": "00048839"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "companyNumber": "00048839",
    "businessName": "BARCLAYS PLC",
    "lei": "213800LBQA1Y9L22JB70",
    "status": "ACTIVE",
    "creationDate": "1896-07-20T00:00:00Z",
    "jurisdiction": "GB",
    "legalAddress": {
      "addressLine1": "1 Churchill Place",
      "locality": "London",
      "postalCode": "E14 5HP",
      "country": "United Kingdom"
    },
    "publicNotices": [
      {
        "date": "2024-05-10",
        "type": "ANNUAL_RETURN",
        "description": "Confirmation statement with updates"
      }
    ]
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
  "message": "Either companyNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No British corporate record found for the provided query."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

A **API de consulta de empresas do Reino Unido** verifica empresas constituídas na Inglaterra, País de Gales, Escócia e Irlanda do Norte por meio do registro empresarial oficial da Grã-Bretanha.

Obtenha em tempo real a situação jurídica, números de empresa de 8 caracteres, Legal Entity Identifiers (LEI), datas de constituição, endereços da sede registrada e documentos regulatórios oficiais para automatizar a verificação KYB e a triagem de fornecedores.

---

## Referência da API

### Notas

- **Normalização do número da empresa:** os números padrão de empresas inglesas têm 8 dígitos, com os zeros à esquerda preservados (ex.: `00048839`). Empresas escocesas começam com `SC`, empresas da Irlanda do Norte com `NI` e Limited Liability Partnerships com `OC`.
- **Integração global do LEI:** quando disponível, a resposta relaciona o Legal Entity Identifier ISO 17442 de 20 caracteres (`lei`) associado à entidade, para conformidade de relatórios financeiros segundo MiFID II e EMIR.
- **Documentos societários:** a lista `publicNotices` inclui as declarações de confirmação mais recentes, entregas de contas e mudanças de situação registradas no registro empresarial oficial.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **PLC britânica ativa (por número da empresa)** | `companyNumber: "00048839"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `lei: "213800LBQA1Y9L22JB70"`, `status: "ACTIVE"`, endereço em Londres e avisos legais |
| **PLC britânica ativa (por nome)** | `companyName: "BARCLAYS PLC"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `companyNumber: "00048839"` |
| **Não encontrado** | `companyNumber: "99999999"` | `404 Not Found` — `code: "NotFound"` |
| **Parâmetros ausentes** | Omita `companyNumber` e `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/gb/company
```

- Parâmetros de consulta: `companyNumber`, `companyName`
