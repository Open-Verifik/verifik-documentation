# Exclusões de saúde dos EUA (HHS OIG LEIE)

> Consulte prestadores e entidades de saúde na List of Excluded Individuals and Entities (LEIE) do Office of Inspector General do HHS dos EUA.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/health-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/health-exclusions`

Consulte prestadores e entidades de saúde na List of Excluded Individuals and Entities (LEIE) do Office of Inspector General do HHS dos EUA.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo do prestador de saúde ou nome da empresa a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | National Provider Identifier (NPI), identificação fiscal ou número do documento de identidade. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: NPI, EIN, PAS, CC). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Exclusion Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
      "lastSeen": "2024-01-01"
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
    "foundInHealthExclusions": false,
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

A **List of Excluded Individuals and Entities (LEIE)** é administrada pelo **U.S. Department of Health and Human Services Office of Inspector General (HHS OIG)** conforme as Seções 1128 e 1156 do Social Security Act.

Profissionais de saúde, clínicas, farmácias e empresas de faturamento incluídos na LEIE são proibidos de participar dos programas federais de saúde (incluindo Medicare, Medicaid e TRICARE) e de receber pagamentos deles. Empregar ou contratar uma parte excluída expõe as organizações de saúde a multas civis (Civil Monetary Penalties, CMP) obrigatórias.

---

## Referência da API

### Casos de uso

- **Credenciamento de prestadores de saúde:** consulte médicos, enfermeiros, especialistas e equipe administrativa antes do onboarding e periodicamente durante o vínculo de trabalho.
- **Triagem de fornecedores:** garanta que fornecedores de equipamentos médicos, farmácias e empresas de faturamento estejam aptos a cobrar dos programas federais de saúde.
- **Prevenção de multas CMP:** evite penalidades legais decorrentes da contratação de entidades de saúde excluídas em nível federal.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/health-exclusions` | Exclusão encontrada (`foundInHealthExclusions: true`). |
| Documento par `10000002` | `/v2/health-exclusions` | Registro limpo (`foundInHealthExclusions: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/health-exclusions
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
