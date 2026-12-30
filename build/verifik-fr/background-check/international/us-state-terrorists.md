# Désignations terroristes du Département d'État américain

> Effectuez des recherches dans les Foreign Terrorist Organizations (FTO) et la Terrorist Exclusion List (TEL) du Department of State américain, ainsi que dans les désignations de l'Executive Order 13224.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/us-state-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/us-terrorists`

Effectuez des recherches dans les Foreign Terrorist Organizations (FTO) et la Terrorist Exclusion List (TEL) du Department of State américain, ainsi que dans les désignations de l'Executive Order 13224.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet de l'entité, du groupe ou du membre individuel (par ex. AL-QA'IDA). Example: `AL-QAIDA`. |
| `documentNumber` | `string` | Conditional | — | Numéro de passeport ou d'enregistrement national. |
| `documentType` | `string` | No | — | Type de document (par ex. PAS, CC). |

### Example Query

```json
{
  "fullName": "AL-QAIDA"
}
```

### Sample Responses

#### 200 (Designation Detected)

```json
{
  "data": {
    "fullName": "AL-QA'IDA",
    "foundInUSTerrorists": true,
    "totalMatches": 1,
    "details": {
      "name": "Al-Qa'ida",
      "type": "Organization",
      "designationTypes": [
        "Foreign Terrorist Organization (FTO)",
        "Specially Designated Global Terrorist (SDGT)",
        "Terrorist Exclusion List (TEL)"
      ],
      "aliases": [
        "The Base",
        "Islamic Army",
        "Qa'idat al-Jihad",
        "AQ"
      ],
      "legalBasis": "INA Section 219 / E.O. 13224",
      "designationDate": "1999-10-08",
      "remarks": "Designated for transnational terrorist acts and extremist militancy."
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Designated)

```json
{
  "data": {
    "fullName": "GLOBAL TRADING LLC",
    "foundInUSTerrorists": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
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

Le **U.S. Department of State**, en coordination avec le Department of Justice et le Department of the Treasury, désigne les personnes, groupes et organisations caritatives impliqués dans le terrorisme mondial en vertu des pouvoirs légaux suivants :

1. **Foreign Terrorist Organizations (FTO)** : désignées en vertu de la **section 219 de l'Immigration and Nationality Act (INA)**. La loi fédérale (18 U.S.C. § 2339B) interdit à quiconque de fournir sciemment un soutien matériel ou des ressources à une FTO.
2. **Specially Designated Global Terrorists (SDGT)** : désignés en vertu de l'**Executive Order 13224**, qui bloque tous les biens et intérêts patrimoniaux relevant de la juridiction américaine.
3. **Terrorist Exclusion List (TEL)** : créée en vertu de la section 411 de l'**USA PATRIOT Act**, elle interdit aux personnes affiliées l'entrée aux États-Unis.

---

## Référence de l'API

### Cas d'usage

- **Conformité légale CFT :** respectez les obligations fédérales de lutte contre le financement du terrorisme et évitez de lourdes responsabilités pénales au titre du 18 U.S.C. § 2339B.
- **Paiements et transferts transfrontaliers :** bloquez les flux d'argent illicites vers les réseaux terroristes désignés, les organisations de façade et les fausses organisations caritatives.
- **Défense, aérospatiale et transport maritime :** assurez-vous que les affrètements logistiques et maritimes ne louent pas de capacité de fret à des organisations désignées.

---

## Tests en sandbox

| Personne recherchée | Résultat attendu |
| :--- | :--- |
| `AL-QAIDA` | Correspondance avec une organisation terroriste (`foundInUSTerrorists: true`, FTO / SDGT). |
| `GLOBAL TRADING LLC` | Aucune correspondance (`foundInUSTerrorists: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/us-terrorists
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
