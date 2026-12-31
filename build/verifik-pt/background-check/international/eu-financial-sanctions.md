# Sanções financeiras consolidadas da UE (FSF)

> Consulte pessoas e entidades nos arquivos consolidados de sanções financeiras da União Europeia (FSF), mantidos pelo SEAE e pela DG FISMA.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

Consulte pessoas e entidades nos arquivos consolidados de sanções financeiras da União Europeia (FSF), mantidos pelo SEAE e pela DG FISMA.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo ou nome da empresa a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número do documento. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: PAS, CC, DNI, NIT). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUFinancialSanctions": false,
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

A **base de dados consolidada de sanções financeiras da União Europeia (FSF)** é a base oficial mantida pelo **Serviço Europeu para a Ação Externa (EEAS)** e pela Direção-Geral da Estabilidade Financeira, dos Serviços Financeiros e da União dos Mercados de Capitais (**DG FISMA**).

Contém todas as pessoas, grupos e entidades sujeitos a sanções financeiras da UE por regulamentos do Conselho, incluindo congelamento de ativos, proibição de fornecer fundos ou recursos econômicos e restrições setoriais.

---

## Referência da API

### Casos de uso

- **Triagem obrigatória de sanções da UE:** cumpra as ordens de congelamento de ativos e as restrições comerciais da União Europeia em instituições financeiras.
- **Due diligence de comércio e exportação:** consulte parceiros comerciais, consignatários e compradores para evitar transações proibidas com agentes sancionados pela UE.
- **KYC de fornecedores e empresas:** consulte beneficiários finais e pessoas jurídicas nas medidas restritivas europeias.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/eu-financial-sanctions` | Registro de sanção encontrado (`foundInEUFinancialSanctions: true`). |
| Documento par `10000002` | `/v2/eu-financial-sanctions` | Registro limpo (`foundInEUFinancialSanctions: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
