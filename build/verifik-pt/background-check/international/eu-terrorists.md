# Sanções da UE contra terroristas (CP931)

> Consulte pessoas e grupos designados na Posição Comum 2001/931/PESC da União Europeia sobre o combate ao terrorismo.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/eu-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-terrorists`

Consulte pessoas e grupos designados na Posição Comum 2001/931/PESC da União Europeia sobre o combate ao terrorismo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo da pessoa ou do grupo a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número do documento. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: PAS, CC, DNI). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Designation Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUTerrorists": true,
    "details": {
      "id": "NK-EU-TERR-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "TERRORIST ALIAS 1;TERRORIST ALIAS 2",
      "birthDate": "1975-01-01",
      "countries": "eu",
      "identifiers": "EU99887766",
      "programs": "EU-TERR",
      "sanctions": "Common Position 2001/931/CFSP",
      "firstSeen": "2020-01-01T00:00:00",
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
    "foundInEUTerrorists": false,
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

O cumprimento das medidas restritivas da União Europeia no combate ao terrorismo é juridicamente vinculante para todas as pessoas físicas da UE, pessoas jurídicas constituídas segundo a lei de um Estado-membro e qualquer negócio realizado na União Europeia.

A **Posição Comum 2001/931/PESC da UE** e o Regulamento (CE) nº 2580/2001 do Conselho estabelecem medidas restritivas específicas contra pessoas, grupos e entidades envolvidos em atos terroristas, impondo o congelamento de ativos e a proibição de disponibilizar fundos.

---

## Referência da API

### Casos de uso

- **Conformidade com sanções e CTF:** cumpra as normas da União Europeia contra o financiamento do terrorismo e as obrigações de congelamento de ativos.
- **Triagem de pagamentos internacionais:** consulte os nomes de beneficiários e remetentes antes de executar transferências SEPA e SWIFT.
- **Onboarding de clientes:** impeça o cadastro de entidades terroristas designadas ou pessoas afiliadas.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/eu-terrorists` | Designação encontrada (`foundInEUTerrorists: true`). |
| Documento par `10000002` | `/v2/eu-terrorists` | Registro limpo (`foundInEUTerrorists: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/eu-terrorists
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
