# Argentine — Personnes politiquement exposées (PEP / UIF Res. 35/2023)

> Recherchez des citoyens argentins (DNI, CUIT, CUIL) et des noms complets dans les registres PEP officiels au titre de la résolution UIF 35/2023, du Decreto 823/2021 et de l'administration publique nationale, avec une période rétroactive de 2 ans après le mandat.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/argentina-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/politically-exposed-persons`

Recherchez des citoyens argentins (DNI, CUIT, CUIL) et des noms complets dans les registres PEP officiels au titre de la résolution UIF 35/2023, du Decreto 823/2021 et de l'administration publique nationale, avec une période rétroactive de 2 ans après le mandat.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI, CUIT ou CUIL argentin (par ex. 12063372 ou 22195694). Requis si fullName est omis. |
| `dni` | `string` | Conditional | — | Alias de documentNumber. |
| `documentType` | `string` | No | — | Type de document : DNI (par défaut), CUIT ou CUIL. |
| `fullName` | `string` | Conditional | — | Nom légal complet de la personne à contrôler. Requis si le numéro du document est omis. |
| `includeFormer` | `boolean` | No | `s` | Inclure les anciennes PEP (*ex-PEP*) dans la période rétroactive légale de 2 ans. Valeur par défaut : true. |

### Example Query

```json
{
  "documentNumber": "12063372",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12063372",
    "fullName": "JAVIER GERARDO MILEI",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "JAVIER GERARDO MILEI",
        "documentNumber": "12063372",
        "entity": "PRESIDENCIA DE LA NACIÓN ARGENTINA",
        "position": "PRESIDENTE DE LA NACIÓN",
        "category": "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de la República Argentina / Presidencia"
      }
    ],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
    "documentType": "DNI",
    "documentNumber": "35123456",
    "fullName": "MARTIN FEDERICO SANCHEZ",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
  "message": "missing documentNumber (DNI/CUIT) or fullName."
}
```

Recherchez des citoyens argentins par **DNI, CUIT ou CUIL (`documentNumber`)** ou par **nom légal complet (`fullName`)** dans les registres officiels consolidés de personnes politiquement exposées (PEP), pour la prévention du blanchiment de capitaux et du financement du terrorisme (AML/CFT), au titre des textes suivants :

- **Resolución UIF N° 35/2023** (*Nómina de Personas Expuestas Políticamente de la Unidad de Información Financiera*)
- **Decreto N° 823/2021** (Régimen de Integridad y Transparencia de la Administración Pública Nacional)
- **Période rétroactive obligatoire de 2 ans après le mandat** (*período de carencia* suivant la cessation des fonctions publiques).

---

## Référence de l'API

### Remarques

- Contrôle réglementaire pour les institutions financières, les fintechs, les bureaux de change, les compagnies d'assurance et les entités supervisées par la UIF Argentina.
- Lorsque `includeFormer=true`, les anciens agents publics compris dans la période rétroactive légale de 2 ans sont renvoyés avec `isFormerPep: true` et `isPep: true`.
- En mode sandbox, les DNI de test sont `12063372` (président de l'Argentine), `22195694` (ministre de l'Économie) et `35123456` (sans correspondance / non PEP).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ar/politically-exposed-persons
```

- Paramètres de requête : `documentNumber`, `dni`, `documentType`, `fullName`, `includeFormer`
