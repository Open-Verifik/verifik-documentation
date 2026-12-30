# Colombie — Conciliation précontentieuse et insolvabilité personnelle

> Consultez les conciliations préalables au contentieux et les dossiers d'insolvabilité personnelle en Colombie par numéro du document.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-sicaac-cases/

Verifik offre un accès direct au registre officiel colombien de règlement des litiges et d'insolvabilité personnelle. En droit colombien (Ley 640 et Ley 2220), la conciliation extrajudiciaire est un préalable légal obligatoire (*requisito de procedibilidad*) avant d'introduire une action civile, commerciale ou du travail en justice.

Cette API fournit des **signaux précoces de prévention de la fraude** : elle détecte les litiges commerciaux et les demandes d'insolvabilité **60 à 120 jours avant** leur apparition dans les registres des tribunaux (Rama Judicial) ou les bureaux de crédit.

---

## 1. Dossiers de conciliation précontentieuse

### Endpoint

```http
GET https://api.verifik.co/v2/co/sicaac/cases
```

*Route alias :* `GET https://api.verifik.co/v2/co/legal/prelitigation`

### En-têtes

| Nom          | Valeur              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Autorisation | `Bearer <token>`   |

### Paramètres de requête

| Paramètre | Type | Requis | Description |
| :--- | :--- | :--- | :--- |
| `documentType` | string | No | Type de document : `CC` (par défaut), `CE`, `TI`, `RC`, `PAS`, `NIT`, `NIE`, `PPT`. |
| `documentNumber` | string | **Oui** | Numéro du document (par exemple `75086330` ou `900123456`). |

### Exemple de réponse

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "CONCILIACION",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "asConvocado": 1,
      "asConvocante": 0,
      "riskLevel": "HIGH"
    },
    "cases": [
      {
        "caseType": "CONCILIACION",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "CONVOCADO",
        "filingDate": "2016-06-17",
        "isInsolvencyCenter": true
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 2. Registre d'insolvabilité personnelle (*Persona Natural No Comerciante*)

Vérifiez si une personne a demandé une restructuration ou une liquidation pour insolvabilité au titre du Titre IV du Code général de procédure colombien (Ley 1564 / Ley 2220).

### Endpoint

```http
GET https://api.verifik.co/v2/co/sicaac/insolvency
```

*Route alias :* `GET https://api.verifik.co/v2/co/legal/insolvency`

### Exemple de réponse

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "INSOLVENCIA",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "insolvencyStatus": "EN_TRAMITE",
      "riskLevel": "CRITICAL"
    },
    "cases": [
      {
        "caseType": "INSOLVENCIA_PERSONA_NATURAL",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "DEUDOR",
        "filingDate": "2016-06-17",
        "status": "EN_TRAMITE"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## Tests en sandbox

Testez en mode sandbox avec ces profils fictifs déterministes :

| Numéro du document | Type | Comportement attendu |
| :--- | :--- | :--- |
| `75086330` | `CC` | Litige actif en tant que `CONVOCADO` (risque élevé) / insolvabilité active (critique). |
| `10254228` | `CC` | Dossier de conciliation en tant que `CONVOCANTE` (risque faible). |
| `900123456` | `NIT` | Dossiers de conciliation commerciale d'entreprises (risque moyen). |
| `12345678` | `CC` | Aucun dossier (`hasRecords: false`, `totalCases: 0`). |
