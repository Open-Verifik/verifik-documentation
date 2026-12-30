# Global — Identificador de entidade jurídica (GLEIF LEI)

> Verifique pessoas jurídicas globais, relações com controladoras e identificadores regulatórios internacionais no registro LEI de 20 caracteres (ISO 17442).
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/world-gleif-lei/

### Endpoint

**GET** `https://api.verifik.co/v2/world/lei`

Consulte uma entidade verificada internacionalmente pelo código LEI ISO 17442 de 20 caracteres, número de registro empresarial local, razão social ou jurisdição.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lei` | `string` | Conditional | — | Legal Entity Identifier ISO 17442 alfanumérico de 20 caracteres (ex.: 5493006MHB84DD0ZWV18). Obrigatório se nenhum outro critério for informado. |
| `companyName` | `string` | Conditional | — | Razão social a pesquisar (ex.: ALPHABET INC.). |
| `registrationNumber` | `string` | No | — | Número do registro empresarial local ou da câmara de comércio (ex.: 5786925). |
| `countryCode` | `string` | No | — | Código de país ISO 3166-1 alfa-2 de duas letras da jurisdição (ex.: US, GB, DE). |

### Example Query

```json
{
  "lei": "5493006MHB84DD0ZWV18"
}
```

### Sample Responses

#### 200 (Active LEI Record)

```json
{
  "data": {
    "lei": "5493006MHB84DD0ZWV18",
    "businessName": "ALPHABET INC.",
    "status": "ACTIVE",
    "jurisdiction": "US-DE",
    "registrationNumber": "5786925",
    "legalAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    },
    "headquartersAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    }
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
  "message": "At least one search parameter (lei, companyName, or registrationNumber) must be supplied."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No entity found matching the specified LEI identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official global corporate registry is temporarily unavailable. Please retry shortly."
}
```

A **API Global Legal Entity Identifier (LEI)** consulta o registro empresarial mundial administrado pela Global Legal Entity Identifier Foundation (GLEIF) segundo a norma internacional **ISO 17442**.

Verifique contrapartes financeiras internacionais, multinacionais, subsidiárias e entidades de negociação institucionais em mais de 200 jurisdições para cumprir exigências financeiras globais obrigatórias, incluindo Dodd-Frank, EMIR, MiFID II e Basileia III.

---

## Referência da API

### Notas

- **Estrutura da ISO 17442:** um código LEI é uma string alfanumérica de 20 caracteres: 4 identificam a Local Operating Unit (LOU), 2 são reservados (`00`), 12 formam o identificador da entidade e 2 são dígitos verificadores (módulo 97).
- **Códigos ISO de jurisdição:** a string `jurisdiction` usa códigos de subdivisão ISO 3166-2 quando aplicável (ex.: `US-DE` para Delaware, EUA).
- **Auditorias de renovação anual:** os Legal Entity Identifiers devem ser renovados anualmente pelo titular. O campo `status` reflete a situação atual no registro empresarial global oficial.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **Entidade ativa (por LEI de 20 caracteres)** | `lei: "5493006MHB84DD0ZWV18"` | `200 OK` — `businessName: "ALPHABET INC."`, `status: "ACTIVE"`, `jurisdiction: "US-DE"`, `registrationNumber: "5786925"` |
| **Entidade ativa (por nome da empresa)** | `companyName: "ALPHABET INC."` | `200 OK` — `lei: "5493006MHB84DD0ZWV18"`, `businessName: "ALPHABET INC."` |
| **Não encontrado** | `lei: "00000000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **Parâmetros ausentes** | Omita `lei`, `registrationNumber` e `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/world/lei
```

- Parâmetros de consulta: `lei`, `companyName`, `registrationNumber`, `countryCode`
