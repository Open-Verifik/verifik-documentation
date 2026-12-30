# Royaume-Uni — Recherche d'entreprises

> Recherchez et vérifiez des sociétés britanniques, leurs dirigeants, leur statut, leur LEI et leurs avis publics via le registre officiel des entreprises.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/uk-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/gb/company`

Interrogez le registre officiel des entreprises du Royaume-Uni par numéro d'immatriculation ou dénomination sociale.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `companyNumber` | `string` | Conditional | — | Numéro d'immatriculation britannique alphanumérique à 8 caractères (par ex. 00048839, SC123456, NI123456). Requis si companyName est omis. |
| `companyName` | `string` | Conditional | — | Dénomination sociale enregistrée (par ex. BARCLAYS PLC). Requise si companyNumber est omis. |

### Example Query

```json
{
  "companyNumber": "00048839"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "companyNumber": "00048839",
    "businessName": "BARCLAYS PLC",
    "lei": "213800LBQA1Y9L22JB70",
    "status": "ACTIVE",
    "creationDate": "1896-07-20T00:00:00Z",
    "jurisdiction": "GB",
    "legalAddress": {
      "addressLine1": "1 Churchill Place",
      "locality": "London",
      "postalCode": "E14 5HP",
      "country": "United Kingdom"
    },
    "publicNotices": [
      {
        "date": "2024-05-10",
        "type": "ANNUAL_RETURN",
        "description": "Confirmation statement with updates"
      }
    ]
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
  "message": "Either companyNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No British corporate record found for the provided query."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

L'**API de recherche d'entreprises au Royaume-Uni** vérifie les entreprises constituées en Angleterre, au pays de Galles, en Écosse et en Irlande du Nord via le registre officiel des entreprises de Grande-Bretagne.

Obtenez en temps réel le statut juridique, le numéro d'entreprise à 8 caractères, le Legal Entity Identifier (LEI), la date de création, l'adresse du siège et les dépôts réglementaires officiels, pour automatiser la vérification KYB et le contrôle des fournisseurs.

---

## Référence de l'API

### Remarques

- **Normalisation du numéro d'entreprise :** les numéros anglais standard comportent 8 chiffres, zéros initiaux compris (par ex. `00048839`). Les numéros des sociétés écossaises commencent par `SC`, ceux des sociétés nord-irlandaises par `NI` et ceux des Limited Liability Partnerships par `OC`.
- **Intégration du LEI mondial :** lorsqu'il est disponible, la réponse indique le Legal Entity Identifier ISO 17442 à 20 caractères (`lei`) associé à l'entité, pour la conformité des déclarations financières au titre de MiFID II et d'EMIR.
- **Dépôts d'entreprise :** la liste `publicNotices` comprend les dernières déclarations de confirmation, les dépôts de comptes et les changements de statut inscrits au registre officiel des entreprises.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **PLC britannique active (par numéro d'entreprise)** | `companyNumber: "00048839"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `lei: "213800LBQA1Y9L22JB70"`, `status: "ACTIVE"`, adresse à Londres et avis légaux |
| **PLC britannique active (par nom)** | `companyName: "BARCLAYS PLC"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `companyNumber: "00048839"` |
| **Introuvable** | `companyNumber: "99999999"` | `404 Not Found` — `code: "NotFound"` |
| **Paramètres manquants** | Omettre à la fois `companyNumber` et `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/gb/company
```

- Paramètres de requête : `companyNumber`, `companyName`
