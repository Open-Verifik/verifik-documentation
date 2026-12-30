# Mondial — Identifiant d'entité juridique (GLEIF LEI)

> Vérifiez les entités juridiques, les liens avec les sociétés mères et les identifiants réglementaires internationaux dans le monde entier, grâce au registre LEI à 20 caractères (ISO 17442).
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/world-gleif-lei/

### Endpoint

**GET** `https://api.verifik.co/v2/world/lei`

Recherchez une entité vérifiée à l'échelle internationale par son code LEI ISO 17442 à 20 caractères, son numéro d'immatriculation local, sa dénomination sociale ou sa juridiction.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lei` | `string` | Conditional | — | Legal Entity Identifier ISO 17442 alphanumérique à 20 caractères (par ex. 5493006MHB84DD0ZWV18). Requis si aucun autre critère n'est fourni. |
| `companyName` | `string` | Conditional | — | Dénomination sociale à rechercher (par ex. ALPHABET INC.). |
| `registrationNumber` | `string` | No | — | Numéro du registre local des entreprises ou de la chambre de commerce (par ex. 5786925). |
| `countryCode` | `string` | No | — | Code pays ISO 3166-1 alpha-2 à deux lettres de la juridiction (par ex. US, GB, DE). |

### Example Query

```json
{
  "lei": "5493006MHB84DD0ZWV18"
}
```

### Sample Responses

#### 200 (Active LEI Record)

```json
{
  "data": {
    "lei": "5493006MHB84DD0ZWV18",
    "businessName": "ALPHABET INC.",
    "status": "ACTIVE",
    "jurisdiction": "US-DE",
    "registrationNumber": "5786925",
    "legalAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    },
    "headquartersAddress": {
      "addressLine1": "1600 Amphitheatre Parkway",
      "city": "Mountain View",
      "region": "CA",
      "postalCode": "94043",
      "country": "US"
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "At least one search parameter (lei, companyName, or registrationNumber) must be supplied."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No entity found matching the specified LEI identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official global corporate registry is temporarily unavailable. Please retry shortly."
}
```

L'**API Global Legal Entity Identifier (LEI)** interroge le registre mondial des entreprises géré par la Global Legal Entity Identifier Foundation (GLEIF) selon la norme internationale **ISO 17442**.

Vérifiez les contreparties financières internationales, multinationales, filiales et institutions de négociation dans plus de 200 juridictions, afin de respecter les obligations financières mondiales, notamment Dodd-Frank, EMIR, MiFID II et Bâle III.

---

## Référence de l'API

### Remarques

- **Structure ISO 17442 :** un code LEI est une chaîne alphanumérique de 20 caractères : 4 identifient la Local Operating Unit (LOU), 2 sont réservés (`00`), 12 identifient l'entité et 2 servent de clé de contrôle (modulo 97).
- **Codes ISO de juridiction :** la chaîne `jurisdiction` utilise les codes de subdivision ISO 3166-2 le cas échéant (par ex. `US-DE` pour le Delaware, États-Unis).
- **Renouvellement annuel :** les Legal Entity Identifiers doivent être renouvelés chaque année par leur titulaire. Le champ `status` indique la situation actuelle dans le registre mondial officiel des entreprises.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **Entité active (par LEI à 20 caractères)** | `lei: "5493006MHB84DD0ZWV18"` | `200 OK` — `businessName: "ALPHABET INC."`, `status: "ACTIVE"`, `jurisdiction: "US-DE"`, `registrationNumber: "5786925"` |
| **Entité active (par nom d'entreprise)** | `companyName: "ALPHABET INC."` | `200 OK` — `lei: "5493006MHB84DD0ZWV18"`, `businessName: "ALPHABET INC."` |
| **Introuvable** | `lei: "00000000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **Paramètres manquants** | Omettre `lei`, `registrationNumber` et `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/world/lei
```

- Paramètres de requête : `lei`, `companyName`, `registrationNumber`, `countryCode`
