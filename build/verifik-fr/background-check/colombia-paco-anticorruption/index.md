# Colombie — Observatoire anticorruption PACO

> Consultez les données d'intégrité consolidées, les sanctions disciplinaires SIRI, les responsabilités fiscales et les pénalités sur marchés publics SECOP via le portail anticorruption officiel de Colombie.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-paco-anticorruption/

### Endpoint

**GET** `https://api.verifik.co/v2/co/paco`

*Route alias :* GET https://api.verifik.co/v2/co/anticorruption

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro de document ou numéro fiscal (NIT ou CC, sans espaces ni tirets). Ex. : 900123456 ou 75086330. |
| `documentType` | `string` | No | — | Type de document : CC (par défaut), CE, NIT, TI, PAS. |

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

Le **Portal Anticorrupción de Colombia (PACO)** est l'observatoire national de la transparence et le centre d'information sur l'intégrité géré par la **Secretaría de Transparencia de la Presidencia de la República**.

PACO réunit et recoupe les données des principaux organes de contrôle de Colombie :
1. **SIRI (Sistema de Información de Registro de Inhabilidades y Sanciones)** : interdictions et sanctions disciplinaires enregistrées par l'autorité disciplinaire compétente.
2. **Boletín de Responsables Fiscales** : décisions de responsabilité fiscale non résolues prononcées par la Contraloría General de la República.
3. **SECOP I, SECOP II et Tienda Virtual** : amendes pour inexécution de contrats administratifs, déclarations de déchéance et exclusions des marchés publics (*inhabilidades para contratar con el Estado*).
4. **Historique des marchés publics** : volume et valeur totale des contrats exécutés auprès des entités publiques municipales, départementales et nationales.

---

## Référence de l'API

### Cas d'usage

- **Vérification des tiers et des fournisseurs :** contrôlez les fournisseurs et prestataires potentiels dans les listes d'exclusion de l'ensemble de l'administration avant d'attribuer des contrats.
- **Fusions-acquisitions et coentreprises :** réalisez des audits de conformité légale sur les entités cibles et leurs dirigeants en Colombie.
- **Conformité des marchés publics :** vérifiez la capacité juridique (*habilidad contractual*) pour éviter de conclure des contrats publics frappés de nullité au titre de la Ley 80 de 1993 et de la Ley 1474 de 2011 (statut anticorruption).

---

## Tests en sandbox

Testez des comportements déterministes dans les environnements sandbox avec ces profils :

| Numéro du document | Type | Comportement attendu |
| :--- | :--- | :--- |
| `900123456` | `NIT` | Profil d'entreprise contractante avec 1 responsabilité fiscale et 1 pénalité SECOP (`hasSanctions: true`). |
| `75086330` | `CC` | Profil de prestataire individuel avec une sanction disciplinaire SIRI active. |
| `12345678` | `CC` | Dossier d'intégrité sans sanction (`hasSanctions: false`, `totalSanctions: 0`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/paco
```

- Paramètres de requête : `documentNumber`, `documentType`
