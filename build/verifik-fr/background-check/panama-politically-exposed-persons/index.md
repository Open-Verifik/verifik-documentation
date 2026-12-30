# Panama — Personnes politiquement exposées (PEP / Ley 23 de 2015 et SBP 10-2015)

> Recherchez des citoyens panaméens (Cédula / CCPA) et des noms complets dans les registres PEP officiels au titre de la Ley N° 23 de 2015 et de l'Acuerdo SBP N° 10-2015, ainsi que ceux des députés de l'Assemblée nationale et des hauts fonctionnaires de l'exécutif, avec une période rétroactive de 2 ans après le mandat.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/panama-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/politically-exposed-persons`

Recherchez des citoyens panaméens (Cédula / CCPA) et des noms complets dans les registres PEP officiels au titre de la Ley N° 23 de 2015 et de l'Acuerdo SBP N° 10-2015, ainsi que ceux des députés de l'Assemblée nationale et des hauts fonctionnaires de l'exécutif, avec une période rétroactive de 2 ans après le mandat.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | Cédula panaméenne (par ex. 8-204-1062 ou 8-0204-01062). Requise si fullName est omis. |
| `documentNumber` | `string` | Conditional | — | Alias de cedula. Example: `8-204-1062`. |
| `documentType` | `string` | No | — | Type de document : CEDULA (par défaut) ou CCPA. |
| `fullName` | `string` | Conditional | — | Nom légal complet de la personne à contrôler. Requis si la cédula est omise. |
| `includeFormer` | `boolean` | No | `s` | Inclure les anciennes PEP (*ex-PEP*) dans la période légale de 2 ans après le mandat. Valeur par défaut : true. |

### Example Query

```json
{
  "documentNumber": "8-204-1062",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-204-1062",
    "fullName": "LAURENTINO CORTIZO COHEN",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA"
    ],
    "matches": [
      {
        "fullName": "LAURENTINO CORTIZO COHEN",
        "documentNumber": "8-204-1062",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE PANAMÁ",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Panamá / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Non-PEP)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-712-901",
    "fullName": "MARIA DEL CARMEN RIOS",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing cedula (documentNumber) or fullName."
}
```

Recherchez des citoyens panaméens par **Cédula (`documentNumber` ou `cedula`)** ou par **nom légal complet (`fullName`)** dans les registres officiels consolidés de personnes politiquement exposées (PEP), pour la conformité à la lutte contre le blanchiment de capitaux (AML/CFT), au titre des textes suivants :

- **Ley N° 23 de 2015** (*Que adopta medidas para prevenir el blanqueo de capitales, el financiamiento del terrorismo y el financiamiento de la proliferación de armas de destrucción masiva*)
- **Acuerdo SBP N° 10-2015** (Superintendencia de Bancos de Panamá - Prevención de Blanqueo de Capitales)
- **Période rétroactive obligatoire de 2 ans après le mandat** (*período de carencia* suivant la cessation des fonctions publiques).

---

## Référence de l'API

### Remarques

- Outil de conformité obligatoire pour les entités financières, avocats, comptables, promoteurs immobiliers et entreprises non financières désignées (*APNFD*) soumis à la législation AML panaméenne.
- Lorsque `includeFormer=true`, les personnes ayant quitté leurs fonctions au cours des 2 dernières années sont renvoyées avec `isFormerPep: true` et `isPep: true`.
- En mode sandbox, les cédulas de test sont `8-204-1062` (haut fonctionnaire de l'exécutif), `8-161-172` (député de l'Assemblée nationale) et `8-712-901` (sans correspondance / non PEP).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pa/politically-exposed-persons
```

- Paramètres de requête : `cedula`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
