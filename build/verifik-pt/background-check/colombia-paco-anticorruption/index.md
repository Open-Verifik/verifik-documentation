# Colômbia — Observatório Anticorrupção PACO

> Consulte registros consolidados de integridade, sanções disciplinares do SIRI, responsabilidades fiscais e penalidades de contratos públicos do SECOP no portal anticorrupção oficial da Colômbia.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-paco-anticorruption/

### Endpoint

**GET** `https://api.verifik.co/v2/co/paco`

*Rota alternativa:* GET https://api.verifik.co/v2/co/anticorruption

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número do documento ou identificação fiscal (NIT ou CC, sem espaços ou hífens). Ex.: 900123456 ou 75086330. |
| `documentType` | `string` | No | — | Tipo de documento: CC (padrão), CE, NIT, TI, PAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "900123456"
}
```

### Sample Responses

#### 200 (Sanctions / Penalties Detected)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "contractorName": "CONSTRUCTORA NACIONAL S.A.S.",
    "hasSanctions": true,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 1,
      "secopPenaltyCount": 1,
      "totalSanctions": 2
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 4,
        "totalValue": 1250000000
      },
      "secopII": {
        "count": 8,
        "totalValue": 3480000000
      },
      "colombiaCompraEficiente": {
        "count": 1,
        "totalValue": 150000000
      }
    },
    "sanctions": [
      {
        "type": "FISCAL",
        "entity": "CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sanctionDate": "2024-03-12",
        "description": "Fallo con responsabilidad fiscal por ejecución irregular de obra pública",
        "amount": 185000000,
        "status": "VIGENTE"
      },
      {
        "type": "PENALIDAD_SECOP",
        "entity": "ALCALDÍA MAYOR DE BOGOTÁ",
        "sanctionDate": "2025-01-20",
        "description": "Declaratoria de incumplimiento contractual con cobro de cláusula penal pecuniaria",
        "amount": 75000000,
        "status": "EN_FIRME"
      }
    ],
    "reportPdfUrl": "https://api.verifik.co/storage/reports/paco-900123456-cert.pdf"
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Compliance Record)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "contractorName": "MARIA FERNANDA ROJAS",
    "hasSanctions": false,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 0,
      "secopPenaltyCount": 0,
      "totalSanctions": 0
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 0,
        "totalValue": 0
      },
      "secopII": {
        "count": 2,
        "totalValue": 45000000
      },
      "colombiaCompraEficiente": {
        "count": 0,
        "totalValue": 0
      }
    },
    "sanctions": [],
    "reportPdfUrl": null
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

O **Portal Anticorrupción de Colombia (PACO)** é o observatório nacional de transparência e a central de informações de integridade administrada pela **Secretaría de Transparencia de la Presidencia de la República**.

O PACO unifica e cruza dados dos principais órgãos de controle da Colômbia:
1. **SIRI (Sistema de Información de Registro de Inhabilidades y Sanciones)**: inabilitações e sanções disciplinares registradas pela autoridade disciplinar competente.
2. **Boletín de Responsables Fiscales**: decisões de responsabilidade fiscal pendentes emitidas pela Contraloría General de la República.
3. **SECOP I, SECOP II e Tienda Virtual**: multas por descumprimento de contratos administrativos, declarações de caducidade e impedimentos de contratação (*inhabilidades para contratar con el Estado*).
4. **Histórico de contratações públicas**: volume e valor total dos contratos executados em entidades públicas municipais, departamentais e nacionais.

---

## Referência da API

### Casos de uso

- **Due diligence de terceiros e fornecedores:** consulte possíveis fornecedores e prestadores nas listas de impedimento de todo o governo antes de firmar contratos.
- **Fusões, aquisições e joint ventures:** realize auditorias de conformidade legal sobre as entidades-alvo e seus executivos na Colômbia.
- **Conformidade em contratações públicas:** verifique a capacidade legal (*habilidad contractual*) para evitar contratos públicos juridicamente nulos segundo a Ley 80 de 1993 e a Ley 1474 de 2011 (Estatuto Anticorrupção).

---

## Testes no sandbox

Teste comportamentos determinísticos em ambientes sandbox usando estes perfis:

| Número do documento | Tipo | Comportamento esperado |
| :--- | :--- | :--- |
| `900123456` | `NIT` | Perfil de empresa contratada com 1 responsabilidade fiscal e 1 registro de penalidade no SECOP (`hasSanctions: true`). |
| `75086330` | `CC` | Perfil de prestador individual com sanção disciplinar ativa no SIRI. |
| `12345678` | `CC` | Registro de integridade limpo (`hasSanctions: false`, `totalSanctions: 0`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/paco
```

- Parâmetros de consulta: `documentNumber`, `documentType`
