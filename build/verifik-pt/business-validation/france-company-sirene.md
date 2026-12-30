# França — Registro de empresas SIRENE

> Verifique pessoas jurídicas e estabelecimentos franceses com dados oficiais do registro SIRENE usando SIREN, SIRET ou razão social.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/france-company-sirene/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/company`

Consulte o registro empresarial oficial da França usando um identificador SIREN, um número SIRET de filial ou o nome da pessoa jurídica.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | SIREN de 9 dígitos da pessoa jurídica ou SIRET de 14 dígitos do estabelecimento (ex.: 775670417). Obrigatório se companyName for omitido. |
| `companyName` | `string` | Conditional | — | Nome oficial da pessoa jurídica ou nome comercial registrado (ex.: LVMH). Obrigatório se documentNumber for omitido. |

### Example Query

```json
{
  "documentNumber": "775670417"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "siren": "775670417",
    "siret": "77567041700051",
    "vatNumber": "FR81775670417",
    "businessName": "LVMH MOET HENNESSY LOUIS VUITTON",
    "status": "ACTIVE",
    "headquarters": {
      "address": "22 AVENUE MONTAIGNE",
      "postalCode": "75008",
      "city": "PARIS",
      "country": "FRANCE"
    },
    "officers": [
      {
        "role": "Président du Conseil d'Administration",
        "name": "ARNAULT BERNARD"
      }
    ],
    "financials": [
      {
        "year": 2023,
        "revenue": 86153000000,
        "netIncome": 15174000000,
        "currency": "EUR"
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
  "message": "Either documentNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No French corporate record found for the provided identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

A **API de verificação de empresas da França** conecta-se ao registro empresarial oficial da França (o diretório SIRENE) para autenticar empresas, subsidiárias e estabelecimentos físicos que operam sob a jurisdição francesa.

Verifique a situação da pessoa jurídica, códigos SIREN de 9 dígitos, identificadores SIRET de 14 dígitos, números de IVA europeus, dirigentes e demonstrações financeiras anuais para viabilizar fluxos automatizados de KYB e due diligence de fornecedores.

---

## Referência da API

### Notas

- **SIREN e SIRET:** o **SIREN** é um identificador único de 9 dígitos atribuído à pessoa jurídica como um todo. O **SIRET** tem 14 dígitos, formados pelo SIREN de 9 dígitos mais um NIC (*Numéro Interne de Classement*) de 5 dígitos, que representa uma filial ou unidade específica.
- **Cálculo do IVA intracomunitário:** na França, o número europeu de identificação do IVA é derivado diretamente do código SIREN por aritmética de módulo 97: `FR + [12 + 3 * (SIREN % 97)] % 97 + SIREN`.
- **Governança corporativa:** o array `officers` inclui representantes legais, diretores-gerais (*Directeurs Généraux*) e membros do conselho informados no registro empresarial oficial.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **Empresa francesa ativa (por SIREN)** | `documentNumber: "775670417"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `siret: "77567041700051"`, `vatNumber: "FR81775670417"`, administradores e dados financeiros |
| **Empresa francesa ativa (por nome)** | `companyName: "LVMH"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `status: "ACTIVE"` |
| **Não encontrado** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **Parâmetros ausentes** | Omita `documentNumber` e `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/fr/company
```

- Parâmetros de consulta: `documentNumber`, `companyName`
