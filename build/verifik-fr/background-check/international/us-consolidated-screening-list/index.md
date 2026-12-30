# U.S. Consolidated Screening List (CSL)

> Recherchez des personnes et des entreprises dans 12 listes fédérales américaines de contrôle des exportations et de parties soumises à restrictions, tenues par les départements du Commerce, d'État et du Trésor.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/us-consolidated-screening-list/

### Endpoint

**GET** `https://api.verifik.co/v2/csl`

Recherchez des personnes et des entreprises dans 12 listes fédérales américaines de contrôle des exportations et de parties soumises à restrictions, tenues par les départements du Commerce, d'État et du Trésor.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet de l'entreprise ou de la personne (par ex. HUAWEI TECHNOLOGIES). |
| `documentNumber` | `string` | Conditional | — | Numéro fiscal, numéro de registre national ou numéro de passeport. |
| `documentType` | `string` | No | — | Type de document (par ex. NIT, PAS, EIN). |

### Example Query

```json
{
  "fullName": "HUAWEI TECHNOLOGIES"
}
```

### Sample Responses

#### 200 (Target Found on CSL)

```json
{
  "data": {
    "fullName": "HUAWEI TECHNOLOGIES CO., LTD.",
    "foundInCSL": true,
    "totalMatches": 1,
    "details": {
      "sourceList": "BIS Entity List (EL)",
      "entityId": "CSL-83921",
      "name": "Huawei Technologies Co., Ltd.",
      "type": "Entity",
      "programs": [
        "EAR Part 744 Supp. 4"
      ],
      "federalRegisterNotice": "84 FR 22961",
      "standardOrder": "For all items subject to the EAR, see license requirement specifics in 744.11.",
      "addresses": [
        {
          "address": "Bantian, Longgang District",
          "city": "Shenzhen",
          "country": "China"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not on CSL)

```json
{
  "data": {
    "fullName": "ACME LOGISTICS CORP",
    "foundInCSL": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

> **INFO: Tarification et Facturation**
- **Recherche par nom (`fullName` fourni) :** Facturée sous `world_api_csl` (**0,10 $ USD** tarif standard), même si des paramètres de document sont également envoyés.
- **Recherche par document (`documentType` + `documentNumber` sans `fullName`) :** Verifik résout d'abord le nom officiel puis vérifie la liste CSL — facturée sous `world_api_csl_document` (**0,30 $ USD** tarif standard, enregistrée comme `dynamic_query_premium`).
- **Indisponibilité de la liste :** Si la liste officielle CSL est indisponible, l'API renvoie **HTTP 409 (`data_source_unavailable_try_again`)** à **0 $** (aucun crédit débité).

La **Consolidated Screening List (CSL)** est tenue par la **U.S. International Trade Administration (ITA)** en collaboration avec les départements du Commerce, d'État et du Trésor. Elle regroupe **12 listes distinctes de contrôle des exportations et de restrictions commerciales** dans un répertoire fédéral unique.

Faire affaire avec des parties inscrites sur la CSL peut enfreindre les Export Administration Regulations (EAR), les International Traffic in Arms Regulations (ITAR) ou les régimes de sanctions commerciales des États-Unis, et entraîner de lourdes sanctions civiles et pénales, la saisie d'expéditions et la perte des privilèges d'exportation américains.

---

## Les 12 listes fédérales consolidées

L'API CSL de Verifik interroge simultanément les 12 listes officielles :

| Organisme | Nom de la liste | Sigle | Objet réglementaire |
| :--- | :--- | :--- | :--- |
| **DOC (BIS)** | **Entity List** | `EL` | Parties présentant un risque de détournement de biens vers des armes de destruction massive ou une utilisation finale militaire. |
| **DOC (BIS)** | **Denied Persons List** | `DPL` | Personnes et entités privées des privilèges d'exportation américains. |
| **DOC (BIS)** | **Unverified List** | `UVL` | Parties dont le BIS n'a pas pu vérifier l'utilisation finale. |
| **DOC (BIS)** | **Military End User List** | `MEU` | Utilisateurs finaux militaires soumis à des exigences particulières de licence d'exportation. |
| **DOS (DDTC)** | **ITAR Debarred** | `DTC` | Entités exclues de la participation aux exportations d'articles et de services de défense. |
| **DOS (ISN)** | **Nonproliferation Sanctions** | `ISN` | Sanctionnées pour violation des règles de non-prolifération chimique, biologique ou balistique. |
| **Treasury (OFAC)** | **Sectoral Sanctions Identifications** | `SSI` | Cibles opérant dans certains secteurs de l'économie russe (énergie, défense, finance). |
| **Treasury (OFAC)** | **Foreign Sanctions Evaders** | `FSE` | Personnes non américaines facilitant le contournement des sanctions visant la Syrie et l'Iran. |
| **Treasury (OFAC)** | **Non-SDN CMIC** | `CMIC` | Entreprises de défense et de technologies de surveillance du complexe militaro-industriel chinois. |
| **Treasury (OFAC)** | **Non-SDN Palestinian Legislative Council** | `PLC` | Membres du Conseil législatif palestinien élus sur la liste du Hamas et frappés d'interdiction. |
| **Treasury (OFAC)** | **CAPTA List** | `CAPTA` | Institutions financières étrangères soumises à des restrictions sur les comptes de correspondants. |
| **Treasury (OFAC)** | **Non-SDN Menu-Based Sanctions** | `NS-MBS` | Interdictions de sanctions spécifiques régies par des Executive Orders. |

---

## Référence de l'API

### Cas d'usage

- **Conformité du commerce mondial et de la chaîne d'approvisionnement :** évitez les exportations, transferts et transbordements interdits de matériel, de logiciels et de technologies.
- **Contrôle des prestataires et fournisseurs :** assurez-vous que les fournisseurs et distributeurs internationaux ne font l'objet d'aucune interdiction BIS ou ITAR.
- **Fusions-acquisitions transfrontalières :** vérifiez que les entités cibles n'ont pas enfreint les contrôles à l'exportation de l'EAR.

---

## Tests en sandbox

| Personne recherchée | Résultat attendu |
| :--- | :--- |
| `HUAWEI TECHNOLOGIES` | Entité inscrite (`foundInCSL: true`, liste : `BIS Entity List`). |
| `ACME LOGISTICS CORP` | Aucune correspondance commerciale (`foundInCSL: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/csl
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
