# Colômbia — Sanções disciplinares da Junta Central de Contadores (JCC)

> Verifique sanções disciplinares, suspensões e cancelamentos de registro de contadores públicos e empresas de auditoria da Colômbia no registro oficial da JCC.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-jcc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/jcc`

*Rota alternativa:* GET https://api.verifik.co/v2/co/jcc/sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número do documento a consultar (5 a 15 dígitos, sem pontos ou hífens). Ex.: 14322443 ou 900123456. |
| `documentType` | `string` | No | — | Tipo de documento: CC (padrão), CE ou NIT. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "14322443"
}
```

### Sample Responses

#### 200 (Sanctions Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "14322443",
    "fullName": "CARLOS ARTURO VALENCIA",
    "hasSanctions": true,
    "totalSanctions": 1,
    "sanctions": [
      {
        "sanctionType": "SUSPENSIÓN",
        "accountantName": "CARLOS ARTURO VALENCIA",
        "documentNumber": "14322443",
        "legalProcess": "2023-511",
        "resolution": "T-018-2026",
        "resolutionDate": "2026-03-26",
        "effectiveDate": "2026-09-30",
        "startDate": "2026-10-01",
        "months": 3,
        "endDate": "2027-01-01",
        "registrationDate": "2026-10-01"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Sanctions)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "fullName": null,
    "hasSanctions": false,
    "totalSanctions": 0,
    "sanctions": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

A **Junta Central de Contadores (JCC)** é o tribunal disciplinar oficial e a autoridade reguladora da profissão contábil na Colômbia, conforme a Ley 43 de 1990 e o Decreto 1955 de 2010.

A Verifik oferece integração direta com o registro oficial para verificar se um contador público (*Contador Público*) ou uma empresa de contabilidade (*Sociedad de Contadores Públicos*) tem sanções disciplinares, suspensões ou cancelamentos, ativos ou históricos, do seu registro profissional (*Tarjeta Profesional*).

---

## Referência da API

### Casos de uso

- **Onboarding de fornecedores e auditores:** garanta que equipes de auditoria externa, auditores estatutários (*Revisores Fiscales*) e consultores contábeis mantenham um histórico profissional sem restrições.
- **Conformidade corporativa e SOX:** reduza o risco nos relatórios financeiros confirmando que os contadores signatários estão legalmente autorizados a certificar demonstrações financeiras segundo a lei colombiana.
- **Compras e licitações:** cumpra as exigências legais ao contratar empresas de consultoria ou contabilidade para licitações públicas e privadas.

---

## Testes no sandbox

Use estes identificadores de teste determinísticos em ambientes sandbox:

| Número do documento | Tipo | Resultado esperado |
| :--- | :--- | :--- |
| `14322443` | `CC` | Perfil de contador sancionado (`hasSanctions: true`, resolução de suspensão ativa `T-018-2026`). |
| `75086330` | `CC` | Perfil de contador sancionado (`hasSanctions: true`, suspensão de 3 meses). |
| `12345678` | `CC` | Registro limpo (`hasSanctions: false`, `totalSanctions: 0`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/jcc
```

- Parâmetros de consulta: `documentNumber`, `documentType`
