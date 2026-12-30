# CIA World Leaders — Chefs d'État et membres de gouvernement

> Recherchez des chefs d'État, ministres et gouverneurs de banques centrales étrangers du monde entier dans le répertoire officiel Chiefs of State, pour la conformité relative aux personnes politiquement exposées (PEP).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/cia-world-leaders/

### Endpoint

**GET** `https://api.verifik.co/v2/cia-world-leaders`

Recherchez des chefs d'État, ministres et gouverneurs de banques centrales étrangers du monde entier dans le répertoire officiel Chiefs of State, pour la conformité relative aux personnes politiquement exposées (PEP).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet de la personne à rechercher (par ex. GUSTAVO PETRO). |
| `documentNumber` | `string` | Conditional | — | Numéro du document. S'il est fourni avec documentType, Verifik retrouve le nom du citoyen avant la recherche. |
| `documentType` | `string` | No | — | Type de document (par ex. CC, PAS). |
| `country` | `string` | No | — | Filtrer par nom de pays ou code ISO-2 (par ex. Colombia, CO). |

### Example Query

```json
{
  "fullName": "GUSTAVO PETRO",
  "country": "Colombia"
}
```

### Sample Responses

#### 200 (PEP Detected)

```json
{
  "data": {
    "fullName": "GUSTAVO FRANCISCO PETRO URREGO",
    "firstName": "GUSTAVO FRANCISCO",
    "lastName": "PETRO URREGO",
    "foundInWorldLeaders": true,
    "totalMatches": 1,
    "details": [
      {
        "name": "Gustavo PETRO Urrego",
        "country": "Colombia",
        "title": "President",
        "department": "Office of the President",
        "updatedAt": "2026-08-15"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Not Found / Clean)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldLeaders": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

Selon la **recommandation 12 du FATF**, les institutions financières, les fintechs et les entités réglementées doivent identifier les **personnes politiquement exposées (PEP)** étrangères, les membres de leur famille proche et leurs proches associés.

Le répertoire **Chiefs of State and Cabinet Members of Foreign Governments de la Central Intelligence Agency (CIA)** fournit des informations mondiales de référence sur les hauts dirigeants gouvernementaux de plus de 190 pays : chefs d'État, premiers ministres, ministres, gouverneurs de banques centrales et responsables diplomatiques.

---

## Référence de l'API

### Cas d'usage

- **Contrôle des PEP étrangères :** repérez les responsables gouvernementaux à haut risque lors de l'entrée en relation afin d'appliquer des mesures de vigilance renforcée (EDD).
- **Banque transfrontalière et gestion de patrimoine :** détectez les gestionnaires de fonds souverains, les ministres des Finances et les dirigeants de banques centrales dans les transactions internationales.
- **Conformité anticorruption (FCPA et UK Bribery Act) :** réduisez les risques dans vos relations avec des entreprises publiques (SOE) et des agents publics étrangers.

---

## Tests en sandbox

| Valeur de la requête | Pays | Résultat attendu |
| :--- | :--- | :--- |
| `GUSTAVO PETRO` | `Colombia` | Correspondance avec une PEP étrangère (`foundInWorldLeaders: true`, titre : "President"). |
| `JOHN DOE` | N'importe lequel | Aucune correspondance (`foundInWorldLeaders: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cia-world-leaders
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`, `country`
