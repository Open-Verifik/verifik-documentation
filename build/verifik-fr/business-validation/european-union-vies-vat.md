# Union européenne — Validation de TVA VIES

> Validez en temps réel les numéros de TVA de l'Union européenne auprès du système officiel européen d'échange d'informations sur la TVA (VIES).
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/european-union-vies-vat/

### Endpoint

**GET** `https://api.verifik.co/v2/eu/vat`

Interrogez le registre officiel des autorités fiscales européennes pour confirmer la validité et l'enregistrement actif d'un numéro de TVA de l'UE.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Code pays ISO à deux lettres de l'État membre (par exemple, IE, FR, ES, DE, IT, NL, XI). |
| `vatNumber` | `string` | Yes | — | Numéro de TVA sans le préfixe du code pays (par ex. 6388047V). |

### Example Query

```json
{
  "countryCode": "IE",
  "vatNumber": "6388047V"
}
```

### Sample Responses

#### 200 (Active VAT Number)

```json
{
  "data": {
    "valid": true,
    "countryCode": "IE",
    "vatNumber": "6388047V",
    "fullVatNumber": "IE6388047V",
    "businessName": "GOOGLE IRELAND LIMITED",
    "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
    "status": "ACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid / Inactive VAT Number)

```json
{
  "data": {
    "valid": false,
    "countryCode": "IE",
    "vatNumber": "0000000X",
    "fullVatNumber": "IE0000000X",
    "businessName": null,
    "address": null,
    "status": "INACTIVE"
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
  "code": "InvalidParameter",
  "message": "countryCode must be a valid 2-letter ISO EU country code (e.g., IE, FR, ES, DE, IT)."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official European authority service is temporarily unavailable. Please retry shortly."
}
```

L'**API européenne de validation de TVA VIES** vérifie en temps réel les numéros de taxe sur la valeur ajoutée (TVA) des entreprises enregistrées dans les 27 États membres de l'Union européenne et en Irlande du Nord (`XI`).

En interrogeant le système officiel européen d'échange d'informations sur la TVA, cet endpoint confirme qu'un numéro de TVA est légalement actif, vérifie la dénomination enregistrée et récupère l'adresse normalisée de l'entreprise, pour la facturation B2B intracommunautaire, la conformité Know Your Business (KYB) et la prévention de la fraude fiscale.

---

## Référence de l'API

### Remarques

- **Exonération fiscale intracommunautaire :** la validation du numéro de TVA auprès de l'autorité européenne officielle est obligatoire pour appliquer l'autoliquidation avec TVA à 0% aux transactions transfrontalières entre États membres de l'UE.
- **Préfixe pays :** indiquez `countryCode` sous forme de code ISO (par ex. `IE`) et `vatNumber` sans préfixe pays (par ex. `6388047V`). L'API construit automatiquement `fullVatNumber`.
- **Protocole nord-irlandais :** les entreprises d'Irlande du Nord qui commercialisent des biens dans le cadre du marché unique de l'UE utilisent le code territorial spécial `XI`.
- **Protection nationale des données :** dans certains États membres (comme l'Allemagne ou l'Espagne), l'autorité peut ne pas divulguer publiquement le nom et l'adresse des entreprises, sauf si un consentement bilatéral spécifique est enregistré.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **TVA UE active (Irlande)** | `countryCode: "IE"`, `vatNumber: "6388047V"` | `200 OK` — `valid: true`, `businessName: "GOOGLE IRELAND LIMITED"`, `fullVatNumber: "IE6388047V"` |
| **TVA UE active (France)** | `countryCode: "FR"`, `vatNumber: "81775670417"` | `200 OK` — `valid: true`, `businessName: "SE LVMH MOET HENNESSY LOUIS VUITTON"`, `fullVatNumber: "FR81775670417"` |
| **Introuvable / TVA non valide** | `countryCode: "IE"`, `vatNumber: "999999999"` | `404 Not Found` — `code: "NotFound"`, numéro de TVA introuvable |
| **Paramètres manquants / non valides** | Omettre `countryCode` ou `vatNumber` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/eu/vat
```

- Paramètres de requête : `countryCode`, `vatNumber`
