# France — Registre des entreprises SIRENE

> Vérifiez des entités juridiques et établissements français avec les données officielles du registre SIRENE à partir du SIREN, du SIRET ou de la dénomination sociale.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/france-company-sirene/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/company`

Interrogez le registre officiel des entreprises françaises avec un SIREN, un SIRET d'établissement ou un nom d'entité juridique.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | SIREN à 9 chiffres de l'entité juridique ou SIRET à 14 chiffres de l'établissement (par ex. 775670417). Requis si companyName est omis. |
| `companyName` | `string` | Conditional | — | Nom officiel de l'entité juridique ou nom commercial enregistré (par ex. LVMH). Requis si documentNumber est omis. |

### Example Query

```json
{
  "documentNumber": "775670417"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "siren": "775670417",
    "siret": "77567041700051",
    "vatNumber": "FR81775670417",
    "businessName": "LVMH MOET HENNESSY LOUIS VUITTON",
    "status": "ACTIVE",
    "headquarters": {
      "address": "22 AVENUE MONTAIGNE",
      "postalCode": "75008",
      "city": "PARIS",
      "country": "FRANCE"
    },
    "officers": [
      {
        "role": "Président du Conseil d'Administration",
        "name": "ARNAULT BERNARD"
      }
    ],
    "financials": [
      {
        "year": 2023,
        "revenue": 86153000000,
        "netIncome": 15174000000,
        "currency": "EUR"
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
  "message": "Either documentNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No French corporate record found for the provided identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

L'**API de vérification d'entreprises en France** se connecte au registre officiel des entreprises françaises (répertoire SIRENE) pour authentifier les sociétés, filiales et établissements physiques relevant de la juridiction française.

Vérifiez le statut de l'entité, le SIREN à 9 chiffres, le SIRET à 14 chiffres, le numéro de TVA européen, les dirigeants et les dépôts de comptes annuels, pour automatiser vos processus KYB et la vérification des fournisseurs.

---

## Référence de l'API

### Remarques

- **SIREN et SIRET :** le **SIREN** est un identifiant unique à 9 chiffres attribué à l'entité juridique dans son ensemble. Le **SIRET** comporte 14 chiffres : les 9 du SIREN et un NIC (*Numéro Interne de Classement*) de 5 chiffres désignant un établissement ou un site précis.
- **Calcul de la TVA intracommunautaire :** en France, le numéro de TVA européen est calculé directement à partir du SIREN par une opération modulo 97 : `FR + [12 + 3 * (SIREN % 97)] % 97 + SIREN`.
- **Gouvernance d'entreprise :** le tableau `officers` comprend les représentants légaux, les directeurs généraux (*Directeurs Généraux*) et les membres du conseil déclarés au registre officiel des entreprises.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **Société française active (par SIREN)** | `documentNumber: "775670417"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `siret: "77567041700051"`, `vatNumber: "FR81775670417"`, dirigeants et données financières |
| **Société française active (par nom)** | `companyName: "LVMH"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `status: "ACTIVE"` |
| **Introuvable** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **Paramètres manquants** | Omettre à la fois `documentNumber` et `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/fr/company
```

- Paramètres de requête : `documentNumber`, `companyName`
