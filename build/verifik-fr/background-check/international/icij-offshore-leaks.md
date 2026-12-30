# Base de données ICIJ Offshore Leaks

> Recherchez les bénéficiaires effectifs, sociétés-écrans offshore secrètes, administrateurs et trusts dans les Panama Papers, Pandora Papers et Paradise Papers.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/icij-offshore-leaks/

### Endpoint

**GET** `https://api.verifik.co/v2/offshore-leaks`

Recherchez les bénéficiaires effectifs, sociétés-écrans offshore secrètes, administrateurs et trusts dans les Panama Papers, Pandora Papers et Paradise Papers.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom de la personne (dirigeant, actionnaire, bénéficiaire) ou de l'entité juridique offshore (par ex. MOSSACK FONSECA). |
| `documentNumber` | `string` | Conditional | — | Numéro d'identification fiscale ou identifiant d'enregistrement national. |
| `documentType` | `string` | No | — | Type de document (par ex. NIT, CC, PAS). |

### Example Query

```json
{
  "fullName": "MOSSACK FONSECA"
}
```

### Sample Responses

#### 200 (Offshore Links Detected)

```json
{
  "data": {
    "fullName": "MOSSACK FONSECA & CO.",
    "foundInOffshoreLeaks": true,
    "totalMatches": 1,
    "details": [
      {
        "entityName": "MOSSACK FONSECA & CO. (BVI) LTD.",
        "sourceLeak": "Panama Papers",
        "role": "Intermediary / Corporate Service Provider",
        "jurisdiction": "British Virgin Islands",
        "linkedTo": "Over 14,000 offshore entities registered in Tortola and Panama",
        "serviceProvider": "Mossack Fonseca",
        "status": "Active / Historical records",
        "nodeId": "10000001"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Offshore Records)

```json
{
  "data": {
    "fullName": "BOGOTA LOGISTICS S.A.S.",
    "foundInOffshoreLeaks": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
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

L'identification des **bénéficiaires effectifs ultimes (UBO)** et des structures opaques dissimulées dans des juridictions offshore est une exigence réglementaire des 5e et 6e directives AML de l'UE, du Corporate Transparency Act (FinCEN) et des normes internationales de transparence fiscale (FATCA / CRS).

La base **Offshore Leaks Database de l'International Consortium of Investigative Journalists (ICIJ)** répertorie plus de **800 000 sociétés, fondations, trusts et intermédiaires offshore** révélés par de grandes enquêtes journalistiques :

- **Panama Papers** (Mossack Fonseca)
- **Pandora Papers** (14 prestataires de services aux sociétés offshore)
- **Paradise Papers** (Appleby et Asiaciti Trust)
- **Offshore Leaks et Bahamas Leaks**
- **FinCEN Files**

---

## Référence de l'API

### Cas d'usage

- **Identification des bénéficiaires effectifs ultimes (UBO) :** remontez les structures sociétaires jusqu'aux véritables bénéficiaires derrière les actions au porteur et les administrateurs prête-noms.
- **Paradis fiscaux et sociétés-écrans :** découvrez des comptes et actifs offshore non déclarés aux îles Vierges britanniques (BVI), au Panama, aux Bahamas, au Samoa et à Chypre.
- **Vigilance renforcée (EDD) :** identifiez les personnalités politiques, dirigeants d'entreprise et contreparties commerciales liés à des enquêtes sur l'évitement fiscal.

---

## Tests en sandbox

| Personne recherchée | Résultat attendu |
| :--- | :--- |
| `MOSSACK FONSECA` | Intermédiaire offshore trouvé (`foundInOffshoreLeaks: true`, Panama Papers). |
| `BOGOTA LOGISTICS` | Aucune correspondance (`foundInOffshoreLeaks: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/offshore-leaks
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
