# Espagne — Validation d'identifiant fiscal (NIF / NIE / CIF)

> Validez les codes d'identification fiscale espagnols (NIF, NIE, CIF) : somme de contrôle cryptographique, type d'entité et enregistrement VIES.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/spain-tax-id-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/es/tax-id/validate`

Validez un identifiant fiscal espagnol avec les formules de contrôle cryptographiques officielles et la base de données de l'administration fiscale.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Identifiant fiscal espagnol à valider (par ex. A28015865, 12345678Z, Y1234567X). |
| `documentType` | `string` | No | — | Classification explicite du document (NIF, NIE ou CIF). Si elle est omise, le service déduit automatiquement le type d'après la syntaxe. |

### Example Query

```json
{
  "documentNumber": "A28015865",
  "documentType": "CIF"
}
```

### Sample Responses

#### 200 (Valid Corporate CIF)

```json
{
  "data": {
    "valid": true,
    "documentNumber": "A28015865",
    "documentType": "CIF",
    "category": "CORPORATION_CIF",
    "entityTypeDescription": "Sociedad Anónima",
    "province": "Madrid",
    "viesRegistered": true,
    "businessName": "TELEFONICA SA"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid Checksum)

```json
{
  "data": {
    "valid": false,
    "documentNumber": "A28015869",
    "documentType": "CIF",
    "category": "INVALID_CHECKSUM",
    "entityTypeDescription": null,
    "province": null,
    "viesRegistered": false,
    "businessName": null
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
  "message": "documentNumber is required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official tax authority service is temporarily unavailable. Please retry shortly."
}
```

L'**API de validation des identifiants fiscaux espagnols** authentifie les codes d'identification fiscale espagnols des citoyens (*NIF*), des résidents étrangers (*NIE*) et des sociétés (*CIF*).

Le service applique les algorithmes officiels de clé de contrôle (lettres de contrôle modulo 23 pour les NIF/NIE des personnes et sommes de contrôle modulo 11 pour les CIF des sociétés), détermine la forme juridique et la province de constitution, et recoupe l'enregistrement dans la base européenne VIES.

---

## Référence de l'API

### Remarques

- **Types d'entités dans les CIF :** la lettre initiale désigne la forme juridique (`A` : Sociedad Anónima, `B` : Sociedad de Responsabilidad Limitada, `C` : Sociedad Colectiva, `G` : Asociaciones, etc.).
- **Détermination de la province :** les deux premiers chiffres du bloc numérique identifient la délégation provinciale de constitution (par ex. `28` pour Madrid, `08` pour Barcelone).
- **Enregistrement VIES :** l'indicateur `viesRegistered` précise si l'entité est inscrite comme opérateur intracommunautaire de TVA actif auprès de l'administration fiscale.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **CIF de société valide (Sociedad Anónima)** | `documentNumber: "A28015865"` | `200 OK` — `valid: true`, `documentType: "CIF"`, `entityTypeDescription: "Sociedad Anónima"`, `province: "Madrid"`, `businessName: "TELEFONICA SA"` |
| **DNI / NIF valide d'une personne physique** | `documentNumber: "12345678Z"` | `200 OK` — `valid: true`, `documentType: "NIF"`, `category: "INDIVIDUAL_DNI"` |
| **Clé de contrôle non valide** | `documentNumber: "A28015860"` | `200 OK` — `valid: false`, `expectedCheckCharacter: "5"` |
| **Introuvable** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **Paramètres manquants** | Omettez `documentNumber` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/es/tax-id/validate
```

- Paramètres de requête : `documentNumber`, `documentType`
