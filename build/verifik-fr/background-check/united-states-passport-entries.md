# États-Unis - Passeport et entrées aux États-Unis

> Consultez les entrées et sorties des États-Unis liées à un passeport à partir des données du voyageur et du passeport
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/united-states-passport-entries/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

Envoyez firstName, lastName, dateOfBirth, passportNumber et passportCountry comme paramètres de requête. Le format de date doit correspondre à votre contrat d'intégration (généralement YYYY-MM-DD ou dd/mm/yyyy).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | Prénom du voyageur tel qu'il figure sur le passeport. Example: `JOHN`. |
| `lastName` | `string` | Yes | — | Nom de famille du voyageur tel qu'il figure sur le passeport. Example: `DOE`. |
| `dateOfBirth` | `string` | Yes | — | Date de naissance (utilisez le format convenu pour votre projet). Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | Numéro de passeport lisible par machine. Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | Pays de délivrance du passeport (code ISO ou nom du pays, selon l'intégration). Example: `CO`. |

### Example Query

```json
{
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMPLE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Utilisez cet endpoint pour demander l'**historique des voyages aux États-Unis lié au passeport** (entrées et sorties), à des fins de contrôle et de conformité. Fournissez les données d'identité du voyageur et les identifiants du passeport comme paramètres de requête.

## Référence de l'API

### Remarques

- La **disponibilité** de ce produit peut être limitée ; confirmez-la auprès de votre responsable de compte avant toute utilisation en production.
- Les **formats des champs** (en particulier `dateOfBirth`) doivent respecter le contrat utilisé par votre intégration Verifik.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/passport/us/entries
```

- Paramètres de requête : `firstName`, `lastName`, `dateOfBirth`, `passportNumber`, `passportCountry`
