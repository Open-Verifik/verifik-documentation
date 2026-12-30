# Designações de terrorismo do Departamento de Estado dos EUA

> Consulte as Foreign Terrorist Organizations (FTO) e a Terrorist Exclusion List (TEL) do Department of State dos EUA, além das designações da Executive Order 13224.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/us-state-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/us-terrorists`

Consulte as Foreign Terrorist Organizations (FTO) e a Terrorist Exclusion List (TEL) do Department of State dos EUA, além das designações da Executive Order 13224.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo da entidade, do grupo ou do integrante individual (ex.: AL-QA'IDA). Example: `AL-QAIDA`. |
| `documentNumber` | `string` | Conditional | — | Número do passaporte ou de registro nacional. |
| `documentType` | `string` | No | — | Tipo de documento (ex.: PAS, CC). |

### Example Query

```json
{
  "fullName": "AL-QAIDA"
}
```

### Sample Responses

#### 200 (Designation Detected)

```json
{
  "data": {
    "fullName": "AL-QA'IDA",
    "foundInUSTerrorists": true,
    "totalMatches": 1,
    "details": {
      "name": "Al-Qa'ida",
      "type": "Organization",
      "designationTypes": [
        "Foreign Terrorist Organization (FTO)",
        "Specially Designated Global Terrorist (SDGT)",
        "Terrorist Exclusion List (TEL)"
      ],
      "aliases": [
        "The Base",
        "Islamic Army",
        "Qa'idat al-Jihad",
        "AQ"
      ],
      "legalBasis": "INA Section 219 / E.O. 13224",
      "designationDate": "1999-10-08",
      "remarks": "Designated for transnational terrorist acts and extremist militancy."
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Designated)

```json
{
  "data": {
    "fullName": "GLOBAL TRADING LLC",
    "foundInUSTerrorists": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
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

O **U.S. Department of State**, em coordenação com o Department of Justice e o Department of the Treasury, designa pessoas, grupos e instituições beneficentes envolvidos no terrorismo global com base nas seguintes competências legais:

1. **Foreign Terrorist Organizations (FTO)**: designadas conforme a **Seção 219 do Immigration and Nationality Act (INA)**. A lei federal (18 U.S.C. § 2339B) proíbe qualquer pessoa de fornecer conscientemente apoio material ou recursos a uma FTO.
2. **Specially Designated Global Terrorists (SDGT)**: designados conforme a **Executive Order 13224**, que bloqueia todos os bens e interesses em bens sujeitos à jurisdição dos EUA.
3. **Terrorist Exclusion List (TEL)**: criada pela Seção 411 do **USA PATRIOT Act**, impede a entrada de pessoas afiliadas nos Estados Unidos.

---

## Referência da API

### Casos de uso

- **Conformidade legal CFT:** cumpra as exigências federais contra o financiamento do terrorismo e evite graves responsabilidades criminais segundo o 18 U.S.C. § 2339B.
- **Pagamentos e remessas internacionais:** bloqueie fluxos ilícitos de dinheiro para redes terroristas designadas, organizações de fachada e instituições beneficentes ilícitas.
- **Defesa, aeroespacial e transporte marítimo:** garanta que fretamentos logísticos e marítimos não aluguem capacidade de carga a organizações designadas.

---

## Testes no sandbox

| Consulta da pessoa | Resultado esperado |
| :--- | :--- |
| `AL-QAIDA` | Correspondência com organização terrorista (`foundInUSTerrorists: true`, FTO / SDGT). |
| `GLOBAL TRADING LLC` | Registro limpo (`foundInUSTerrorists: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/us-terrorists
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
