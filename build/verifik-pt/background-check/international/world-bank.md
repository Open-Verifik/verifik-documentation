# Empresas e pessoas impedidas pelo Banco Mundial

> Consulte fornecedores, contratados e pessoas impedidos de participar de contratos financiados pelo Banco Mundial por práticas corruptas, fraudulentas ou de conluio.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/world-bank/

### Endpoint

**GET** `https://api.verifik.co/v2/world-bank`

Consulte fornecedores, contratados e pessoas impedidos de participar de contratos financiados pelo Banco Mundial por práticas corruptas, fraudulentas ou de conluio.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome da empresa ou da pessoa a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Registro fiscal ou número do documento nacional de identidade. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: NIT, EIN, CC, PAS). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Debarment Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInWorldBank": true,
    "details": {
      "supplierId": 999999,
      "name": "MARIA ELENA LOPEZ GARCIA",
      "type": "F",
      "country": "United States",
      "address": "1818 H Street NW, Washington, DC 20433",
      "debarFromDate": "2022-01-01",
      "debarToDate": "2027-01-01",
      "debarReason": "Fraudulent Practices",
      "ineligibilityStatus": "Debarred"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldBank": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

A **World Bank Listing of Ineligible Firms & Individuals** reúne empresas e pessoas sancionadas e declaradas inelegíveis para receber contratos financiados pelo Banco Mundial. Os impedimentos são decididos segundo os procedimentos de sanções do Grupo Banco Mundial por práticas fraudulentas, corruptas, de conluio, coercitivas ou obstrutivas.

Pelo **Agreement for Mutual Enforcement of Debarment Decisions (acordo multilateral de impedimento cruzado)** de 2010, impedimentos superiores a um ano são aplicados mutuamente pelos bancos multilaterais de desenvolvimento participantes (IDB, ADB, EBRD e AfDB).

---

## Referência da API

### Casos de uso

- **Conformidade em compras e licitações:** verifique se empresas de engenharia e consultores licitantes não estão sujeitos a impedimento multilateral antes da adjudicação do contrato.
- **Conformidade em financiamentos multilaterais:** cumpra as diretrizes de projetos de desenvolvimento internacional que proíbem subcontratar entidades impedidas.
- **Onboarding de fornecedores corporativos:** consulte fornecedores globais e parceiros de consórcio em projetos de obras públicas e infraestrutura.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/world-bank` | Registro de impedimento encontrado (`foundInWorldBank: true`). |
| Documento par `10000002` | `/v2/world-bank` | Registro limpo (`foundInWorldBank: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/world-bank
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
