# Liste consolidée des sanctions de l'OFSI (Royaume-Uni)

> Effectuez des recherches dans la liste consolidée de l'Office of Financial Sanctions Implementation (OFSI) et du FCDO britanniques, pour la conformité aux sanctions SAMLA après le Brexit.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/uk-ofsi-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/ofsi`

Effectuez des recherches dans la liste consolidée de l'Office of Financial Sanctions Implementation (OFSI) et du FCDO britanniques, pour la conformité aux sanctions SAMLA après le Brexit.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom de la personne ou de l'entreprise (par ex. ROMAN ABRAMOVICH). Example: `ROMAN ARKADYEVICH ABRAMOVICH`. |
| `documentNumber` | `string` | Conditional | — | Numéro de passeport, de pièce d'identité nationale ou d'immatriculation de l'entreprise. |
| `documentType` | `string` | No | — | Type de document (par ex. PAS, CC). |

### Example Query

```json
{
  "fullName": "ROMAN ARKADYEVICH ABRAMOVICH"
}
```

### Sample Responses

#### 200 (Designated Target Detected)

```json
{
  "data": {
    "fullName": "ROMAN ARKADYEVICH ABRAMOVICH",
    "firstName": "ROMAN",
    "lastName": "ABRAMOVICH",
    "foundInOFSI": true,
    "details": {
      "groupID": "14212",
      "name": "Roman Arkadyevich ABRAMOVICH",
      "nameNonLatinScript": "Роман Аркадьевич Абрамович",
      "regimeName": "Russia (Sanctions) (EU Exit) Regulations 2019",
      "sanctionsImposed": [
        "Asset freeze",
        "Disqualification from acting as a company director",
        "Trust services sanctions",
        "Travel ban"
      ],
      "individualOrEntity": "Individual",
      "dob": "1966-10-24",
      "nationality": "Russia, Israel, Portugal",
      "passportNumber": "4509******",
      "lastUpdated": "2026-04-12"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "DAVID WILLIAMS",
    "firstName": "DAVID",
    "lastName": "WILLIAMS",
    "foundInOFSI": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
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

L'**Office of Financial Sanctions Implementation (OFSI)**, rattaché à **HM Treasury**, est l'organisme légalement chargé de mettre en œuvre et de faire respecter les sanctions financières au Royaume-Uni au titre du **Sanctions and Anti-Money Laundering Act 2018 (SAMLA)**.

Les sanctions financières britanniques s'appliquent à toute personne présente sur le territoire et dans la mer territoriale du Royaume-Uni, ainsi qu'à toutes les personnes britanniques (ressortissants et entités constituées au Royaume-Uni), où qu'elles se trouvent dans le monde. Leur violation est une infraction pénale grave, passible d'une peine pouvant aller jusqu'à sept ans d'emprisonnement et de sanctions pécuniaires civiles pouvant atteindre £1 million ou 50% de la valeur de l'infraction.

---

## Régimes de sanctions britanniques couverts

La liste consolidée de l'OFSI compte plus de 8 900 personnes, sociétés, navires et aéronefs désignés au titre de différents régimes géopolitiques et thématiques :

- **Régimes géographiques :** Russie, Biélorussie, Iran, Corée du Nord (RPDC), Syrie, Venezuela, Myanmar.
- **Régimes thématiques :** lutte mondiale contre la corruption, droits de l'homme (*type Magnitsky*), antiterrorisme, cybercriminalité, armes chimiques et désinformation.

---

## Référence de l'API

### Cas d'usage

- **Transactions financières au Royaume-Uni et en livres sterling :** assurez-vous que les paiements, prêts et dépôts sous séquestre en GBP ou transitant par des chambres de compensation britanniques ne concernent aucune personne désignée.
- **Conseil aux entreprises et en patrimoine :** contrôlez les bénéficiaires effectifs et les bénéficiaires de trusts pour respecter les interdictions britanniques sur les services fiduciaires.
- **Assurance maritime et aérienne :** évitez d'assurer des navires et aéronefs figurant sur la liste des désignations de l'OFSI.

---

## Tests en sandbox

| Personne recherchée | Résultat attendu |
| :--- | :--- |
| `ROMAN ABRAMOVICH` | Correspondance avec une personne désignée (`foundInOFSI: true`, gel des avoirs et interdiction d'exercer comme administrateur). |
| `DAVID WILLIAMS` | Aucune correspondance (`foundInOFSI: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ofsi
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
