# Entreprises et particuliers exclus par la Banque mondiale

> Recherchez les fournisseurs, entrepreneurs et personnes exclus des contrats financés par la Banque mondiale pour corruption, fraude ou collusion.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/world-bank/

### Endpoint

**GET** `https://api.verifik.co/v2/world-bank`

Recherchez les fournisseurs, entrepreneurs et personnes exclus des contrats financés par la Banque mondiale pour corruption, fraude ou collusion.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom de l'entreprise ou de la personne à rechercher. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Numéro d'enregistrement fiscal ou numéro d'identité national. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (par ex. NIT, EIN, CC, PAS). Par défaut : CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Debarment Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInWorldBank": true,
    "details": {
      "supplierId": 999999,
      "name": "MARIA ELENA LOPEZ GARCIA",
      "type": "F",
      "country": "United States",
      "address": "1818 H Street NW, Washington, DC 20433",
      "debarFromDate": "2022-01-01",
      "debarToDate": "2027-01-01",
      "debarReason": "Fraudulent Practices",
      "ineligibilityStatus": "Debarred"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldBank": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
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

La **World Bank Listing of Ineligible Firms & Individuals** recense les entreprises et personnes sanctionnées et déclarées inéligibles à l'attribution de contrats financés par la Banque mondiale. Les exclusions sont prononcées selon les procédures de sanctions du Groupe de la Banque mondiale pour fraude, corruption, collusion, coercition ou obstruction.

En vertu de l'**Agreement for Mutual Enforcement of Debarment Decisions (accord multilatéral d'exclusion croisée)** de 2010, les exclusions de plus d'un an sont appliquées réciproquement par les banques multilatérales de développement participantes (IDB, ADB, EBRD et AfDB).

---

## Référence de l'API

### Cas d'usage

- **Conformité des achats et appels d'offres :** vérifiez que les sociétés d'ingénierie et consultants soumissionnaires ne font l'objet d'aucune exclusion multilatérale avant l'attribution du contrat.
- **Conformité des financements multilatéraux :** respectez les directives des projets de développement international interdisant la sous-traitance à des entités exclues.
- **Intégration des fournisseurs d'entreprise :** contrôlez les fournisseurs mondiaux et partenaires de consortium dans les projets de travaux publics et d'infrastructure.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/world-bank` | Exclusion trouvée (`foundInWorldBank: true`). |
| Document pair `10000002` | `/v2/world-bank` | Aucune correspondance (`foundInWorldBank: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/world-bank
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
