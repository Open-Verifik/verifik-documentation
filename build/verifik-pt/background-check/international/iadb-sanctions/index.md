# Sanções do Banco Interamericano de Desenvolvimento (IDB)

> Consulte empresas e pessoas sancionadas pelo Grupo Banco Interamericano de Desenvolvimento por práticas corruptas, fraudulentas ou coercitivas.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

Consulte empresas e pessoas sancionadas pelo Grupo Banco Interamericano de Desenvolvimento por práticas corruptas, fraudulentas ou coercitivas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo da empresa ou da pessoa a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Identificação fiscal da empresa ou número do documento nacional de identidade. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: NIT, EIN, CC, PAS). Padrão: CC. |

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
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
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
    "foundInIADB": false,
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

A lista de sanções do **Banco Interamericano de Desenvolvimento (IDB / BID)** reúne empresas e pessoas sancionadas pelo Comitê de Sanções do Grupo BID por práticas proibidas, incluindo fraude, corrupção, conluio e coerção, relacionadas a atividades financiadas pelo BID.

As sanções impostas pelo Grupo BID incluem impedimento público, não impedimento condicional e advertências, e são aplicadas globalmente pelos bancos multilaterais de desenvolvimento participantes por meio do Acordo de Impedimento Cruzado de 2010.

---

## Referência da API

### Casos de uso

- **Due diligence de infraestrutura na América Latina:** consulte empreiteiras e empresas de engenharia que concorrem em projetos de infraestrutura na América Latina e no Caribe.
- **Verificação de impedimento cruzado:** garanta a conformidade com as sanções de bancos multilaterais antes de firmar acordos de consórcio ou joint venture.
- **Programas de integridade de fornecedores:** mantenha uma trilha de auditoria automatizada da conformidade dos fornecedores segundo as diretrizes institucionais anticorrupção.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/iadb-sanctions` | Registro de sanção encontrado (`foundInIADB: true`). |
| Documento par `10000002` | `/v2/iadb-sanctions` | Registro limpo (`foundInIADB: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
