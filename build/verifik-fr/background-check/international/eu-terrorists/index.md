# Sanctions antiterroristes de l'UE (CP931)

> Recherchez les personnes et groupes désignés au titre de la position commune 2001/931/PESC de l'Union européenne relative à la lutte contre le terrorisme.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/eu-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-terrorists`

Recherchez les personnes et groupes désignés au titre de la position commune 2001/931/PESC de l'Union européenne relative à la lutte contre le terrorisme.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet de la personne ou du groupe à rechercher. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Numéro du document. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (p. ex. PAS, CC, DNI). Par défaut : CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Designation Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUTerrorists": true,
    "details": {
      "id": "NK-EU-TERR-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "TERRORIST ALIAS 1;TERRORIST ALIAS 2",
      "birthDate": "1975-01-01",
      "countries": "eu",
      "identifiers": "EU99887766",
      "programs": "EU-TERR",
      "sanctions": "Common Position 2001/931/CFSP",
      "firstSeen": "2020-01-01T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUTerrorists": false,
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

Le respect des mesures restrictives de l'Union européenne en matière de lutte contre le terrorisme est juridiquement contraignant pour toutes les personnes physiques de l'UE, les personnes morales constituées selon le droit d'un État membre et toute activité commerciale exercée dans l'Union européenne.

La **position commune 2001/931/PESC de l'UE** et le règlement (CE) n° 2580/2001 du Conseil instaurent des mesures restrictives spécifiques contre les personnes, groupes et entités impliqués dans des actes de terrorisme, en imposant le gel des avoirs et l'interdiction de mettre des fonds à disposition.

---

## Référence de l'API

### Cas d'usage

- **Conformité aux sanctions et à la lutte contre le financement du terrorisme :** respectez la réglementation de l'Union européenne contre le financement du terrorisme et les obligations de gel des avoirs.
- **Contrôle des paiements transfrontaliers :** vérifiez les noms des bénéficiaires et des donneurs d'ordre avant d'exécuter des virements SEPA et SWIFT.
- **Intégration des clients :** empêchez l'entrée en relation avec des entités terroristes désignées ou des personnes affiliées.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/eu-terrorists` | Désignation trouvée (`foundInEUTerrorists: true`). |
| Document pair `10000002` | `/v2/eu-terrorists` | Aucune correspondance (`foundInEUTerrorists: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/eu-terrorists
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
