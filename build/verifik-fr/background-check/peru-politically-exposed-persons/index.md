# Pérou — Personnes politiquement exposées (PEP / SBS PLAFT)

> Recherchez des numéros DNI ou CE péruviens et des noms complets dans les répertoires PEP officiels du Pérou au titre de la résolution SBS 2660-2015, de la résolution SBS 4349-2016 (modifiée par les Res. SBS 00199-2025 et 02868-2025) et de la réglementation PLAFT.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/peru-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/politically-exposed-persons`

Recherchez des numéros DNI ou CE péruviens et des noms complets dans les répertoires PEP officiels du Pérou au titre de la résolution SBS 2660-2015, de la résolution SBS 4349-2016 (modifiée par les Res. SBS 00199-2025 et 02868-2025) et de la réglementation PLAFT.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI péruvien (8 chiffres) ou CE (9 à 12 caractères alphanumériques). Requis si fullName est omis. Example: `06256217`. |
| `documentType` | `string` | No | — | DNI (par défaut) ou CE. |
| `fullName` | `string` | Conditional | — | Nom complet de la personne à contrôler (par ex. DINA ERCILIA BOLUARTE ZEGARRA). Requis si documentNumber est omis. |
| `includeFormer` | `boolean` | No | `s` | Inclure les anciennes PEP (*ex-PEP*) dans la période rétroactive de 2 ans après la cessation des fonctions, établie par la Res. SBS 4349-2016 / 02868-2025. Valeur par défaut : true. Indiquez false pour ne renvoyer que les fonctions actuellement exercées. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "06256217",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match Found)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "06256217",
    "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": true,
    "totalMatches": 2,
    "categories": [
      "a",
      "b"
    ],
    "includeFormer": true,
    "matches": [
      {
        "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
        "documentType": "DNI",
        "documentNumber": "06256217",
        "position": "PRESIDENTA DE LA REPÚBLICA DEL PERÚ",
        "entity": "DESPACHO PRESIDENCIAL",
        "category": "a",
        "categoryLabel": "President of the Republic, Vice Presidents, Members of Congress, and Parliamentarians",
        "categoryLabelEs": "Presidente de la República, Vicepresidentes, Congresistas y Parlamentarios",
        "department": "LIMA",
        "startDate": "2022-12-07",
        "endDate": null,
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": false,
        "source": "PORTAL DEL ESTADO PERUANO / CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sourceUrl": "https://www.gob.pe/presidencia",
        "fiscalYear": "2025",
        "declarationOpportunity": "AL INICIO"
      }
    ],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / Non-PEP)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000009",
    "fullName": "JUAN CARLOS QUISPE MAMANI",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "includeFormer": true,
    "matches": [],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber or fullName\n.At least one of documentNumber or fullName is required"
}
```

Recherchez des **DNI** (*Documento Nacional de Identidad*), des **CE** (*Carné de Extranjería*) ou des **noms complets** péruviens dans le répertoire consolidé des personnes politiquement exposées (PEP) du Pérou, pour la conformité **PLAFT** (*Prevención del Lavado de Activos y del Financiamiento del Terrorismo*), au titre des textes suivants :

- **Resolución SBS N° 2660-2015** (*Reglamento de Gestión de Riesgos de Lavado de Activos y del Financiamiento del Terrorismo*)
- **Resolución SBS N° 4349-2016** (modifiée par la **Resolución SBS N° 00199-2025** et la **Resolución SBS N° 02868-2025**), y compris les catégories de classification de l'**Anexo Numeral 2** (`a` à `m`) et la **période rétroactive obligatoire de 2 ans après la cessation des fonctions** (*ex-PEP*).

---

## Catégories du SBS Anexo Numeral 2 (`a` – `m`)

Chaque résultat correspondant est automatiquement classé dans la catégorie applicable de l'**Anexo Numeral 2 de la résolution SBS 4349-2016 / 02868-2025** :

| Catégorie | Description (SBS Anexo Numeral 2) |
| :--- | :--- |
| `a` | Président de la République, vice-présidents, membres du Congrès (*Congresistas*) et parlementaires andins |
| `b` | Ministres, vice-ministres, secrétaires généraux et dirigeants des entités publiques nationales |
| `c` | Gouverneurs régionaux, vice-gouverneurs, conseillers régionaux, maires (*Alcaldes*) et conseillers municipaux (*Regidores*) |
| `d` | Juges de la Cour suprême et des cours supérieures, magistrats du Tribunal constitutionnel, JNJ et procureurs suprêmes/supérieurs |
| `e` | Dirigeants et membres du conseil des organismes constitutionnels autonomes (BCRP, SBS, JNE, ONPE, RENIEC, Contraloría, Defensoría) |
| `f` | Officiers généraux et amiraux des forces armées (*Fuerzas Armadas*) et de la Police nationale du Pérou (*PNP*) |
| `g` | Ambassadeurs, consuls et hauts représentants diplomatiques |
| `h` | Administrateurs, directeurs généraux et cadres dirigeants des entreprises publiques (FONAFE, Petroperú, Banco de la Nación) |
| `i` | Fondateurs, membres du Comité exécutif national (CEN) et représentants légaux des partis politiques |
| `j` | Hauts responsables d'organisations internationales opérant au Pérou |
| `k` | Agents publics responsables de l'administration, du budget, des finances, de la logistique, de la trésorerie et des marchés publics |
| `l` | Proches associés, collaborateurs et parents jusqu'au deuxième degré de consanguinité / d'affinité |
| `m` | Autres hauts fonctionnaires et directeurs tenus de déposer des déclarations sous serment (*DDJJ / DJI*) |

---

## Tests en sandbox

Utilisez ces identifiants de test déterministes dans les environnements sandbox (`isSandbox` activé) :

| Numéro du document | Type | Nom complet | Résultat attendu |
| :--- | :--- | :--- | :--- |
| `06256217` | `DNI` | `DINA ERCILIA BOLUARTE ZEGARRA` | PEP active (`isPep: true`, catégories `a`, `b`) |
| `10000001` | `DNI` | `GUSTAVO LINO ADRIANZEN OLAYA` | PEP active — Président du Conseil des ministres (`isPep: true`, catégorie `b`) |
| `10000002` | `DNI` | `EDUARDO SALHUANA CAVIDES` | PEP active — Membre du Congrès (`isPep: true`, catégorie `a`) |
| `10000003` | `DNI` | `RAFAEL BERNARDO LOPEZ ALIAGA CAZORLA` | PEP active — Maire de Lima (`isPep: true`, catégorie `c`) |
| `10000004` | `DNI` | `JAVIER AREVALO VELA` | PEP active — magistrat de la Cour suprême (`isPep: true`, catégorie `d`) |
| `10000005` | `DNI` | `JULIO EMILIO VELARDE FLORES` | PEP active — Président de la Banque centrale de réserve BCRP (`isPep: true`, catégorie `e`) |
| `10000006` | `DNI` | `VICTOR JOSE ZANABRIA ANGULO` | PEP active — Commandant général de la PNP (`isPep: true`, catégorie `f`) |
| `10000007` | `DNI` | `ALBERTO OTAROLA PENARANDA` | Ancienne PEP (*ex-PEP* dans la période SBS de 2 ans : `isPep: true`, `isFormerPep: true` lorsque `includeFormer=true` ; `isPep: false` lorsque `includeFormer=false`) |
| `10000009` | `DNI` | `JUAN CARLOS QUISPE MAMANI` | Dossier sans PEP (`isPep: false`, `totalMatches: 0`) |
| `001234567` | `CE` | `MARIA FERNANDA GOMEZ PEREZ` | Résident étranger non PEP (`isPep: false`, `totalMatches: 0`) |
| `90040401` | `DNI` | — | Renvoie `404 NotFound` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pe/politically-exposed-persons
```

- Paramètres de requête : `documentNumber`, `documentType`, `fullName`, `includeFormer`
