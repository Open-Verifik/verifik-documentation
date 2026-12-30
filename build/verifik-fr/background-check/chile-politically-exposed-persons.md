# Chili — Personnes politiquement exposées (PEP / Ley 19.913 et UAF)

> Recherchez des citoyens chiliens (RUT) et des noms complets dans les registres PEP officiels au titre de la Ley N° 19.913, de la Circular UAF N° 49/2012 et des registres de hauts fonctionnaires, avec une période rétroactive de 2 ans après le mandat.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/chile-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/politically-exposed-persons`

Recherchez des citoyens chiliens (RUT) et des noms complets dans les registres PEP officiels au titre de la Ley N° 19.913, de la Circular UAF N° 49/2012 et des registres de hauts fonctionnaires, avec une période rétroactive de 2 ans après le mandat.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | Numéro RUT chilien (par ex. 16152235-6 ou 7012456-8). Requis si fullName est omis. |
| `documentNumber` | `string` | Conditional | — | Alias de rut. Example: `16152235-6`. |
| `documentType` | `string` | No | — | Type de document : RUT (par défaut). |
| `fullName` | `string` | Conditional | — | Nom légal complet de la personne à contrôler. Requis si le RUT est omis. |
| `includeFormer` | `boolean` | No | `s` | Inclure les anciennes PEP (*ex-PEP*) dans la période rétroactive légale de 2 ans. Valeur par défaut : true. |

### Example Query

```json
{
  "documentNumber": "16152235-6",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "RUT",
    "documentNumber": "16152235-6",
    "fullName": "GABRIEL BORIC FONT",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "GABRIEL BORIC FONT",
        "documentNumber": "16152235-6",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE CHILE",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Chile / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
    "documentType": "RUT",
    "documentNumber": "18945612-3",
    "fullName": "CAMILA ANDREA SILVA SOTO",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
  "message": "missing rut (documentNumber) or fullName."
}
```

Recherchez des citoyens chiliens par **RUT (`documentNumber` ou `rut`)** ou par **nom légal complet (`fullName`)** dans les registres officiels consolidés de personnes politiquement exposées (PEP), pour la prévention du blanchiment de capitaux et du financement du terrorisme (AML/CFT), au titre des textes suivants :

- **Ley N° 19.913** (*Crea la Unidad de Análisis Financiero y modifica diversas disposiciones en materia de lavado y blanqueo de activos*)
- **Circular UAF N° 49/2012** (Instrucciones sobre Personas Expuestas Políticamente)
- **Période rétroactive obligatoire de 2 ans après le mandat** (*período de carencia* suivant la cessation des fonctions publiques).

---

## Référence de l'API

### Remarques

- Contrôle réglementaire pour les institutions financières, les fintechs, les courtiers en valeurs mobilières et les entités déclarantes réglementées par la UAF Chile.
- Lorsque `includeFormer=true`, les anciens agents publics ayant quitté leurs fonctions au cours des 2 dernières années sont renvoyés avec `isFormerPep: true` et `isPep: true`.
- En mode sandbox, les RUT de test sont `16152235-6` (président), `7012456-8` (ministre des Finances) et `18945612-3` (sans correspondance / non PEP).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/politically-exposed-persons
```

- Paramètres de requête : `rut`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
