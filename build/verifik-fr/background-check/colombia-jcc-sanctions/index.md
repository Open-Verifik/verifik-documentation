# Colombie — Sanctions disciplinaires de la Junta Central de Contadores (JCC)

> Vérifiez les sanctions disciplinaires, les suspensions et les annulations de licence des experts-comptables et cabinets d'audit colombiens dans le registre officiel de la JCC.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-jcc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/jcc`

*Route alias :* GET https://api.verifik.co/v2/co/jcc/sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro du document à consulter (5 à 15 chiffres, sans points ni tirets). Ex. : 14322443 ou 900123456. |
| `documentType` | `string` | No | — | Type de document : CC (par défaut), CE ou NIT. |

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

La **Junta Central de Contadores (JCC)** est le tribunal disciplinaire officiel et l'autorité de régulation de la profession comptable en Colombie, en vertu de la Ley 43 de 1990 et du Decreto 1955 de 2010.

Verifik offre une intégration directe avec le registre officiel pour vérifier si un expert-comptable (*Contador Público*) ou un cabinet comptable (*Sociedad de Contadores Públicos*) fait ou a fait l'objet de sanctions disciplinaires, de suspensions ou d'annulations de sa carte professionnelle (*Tarjeta Profesional*).

---

## Référence de l'API

### Cas d'usage

- **Intégration de fournisseurs et d'auditeurs :** assurez-vous que les équipes d'audit externe, les commissaires aux comptes (*Revisores Fiscales*) et les conseillers comptables conservent un dossier professionnel irréprochable.
- **Conformité d'entreprise et SOX :** réduisez les risques liés à l'information financière en vérifiant que les comptables signataires sont légalement autorisés à certifier des états financiers selon le droit colombien.
- **Achats et appels d'offres :** respectez les obligations légales lorsque vous engagez des cabinets de conseil ou de comptabilité pour des appels d'offres publics et privés.

---

## Tests en sandbox

Utilisez ces identifiants de test déterministes dans les environnements sandbox :

| Numéro du document | Type | Résultat attendu |
| :--- | :--- | :--- |
| `14322443` | `CC` | Profil de comptable sanctionné (`hasSanctions: true`, résolution de suspension active `T-018-2026`). |
| `75086330` | `CC` | Profil de comptable sanctionné (`hasSanctions: true`, suspension de 3 mois). |
| `12345678` | `CC` | Dossier sans sanction (`hasSanctions: false`, `totalSanctions: 0`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/jcc
```

- Paramètres de requête : `documentNumber`, `documentType`
