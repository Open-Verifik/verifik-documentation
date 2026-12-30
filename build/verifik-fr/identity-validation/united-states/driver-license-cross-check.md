# États-Unis — Vérification croisée du code-barres du permis de conduire

> Authentifiez les permis de conduire américains en recoupant les données décodées du code-barres PDF417 AAMVA avec l'OCR du recto ou les attributs d'identité déclarés par l'utilisateur.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity-validation/united-states/driver-license-cross-check/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/cross-check`

Recoupez les champs d'identité fournis par l'utilisateur ou issus de l'OCR du recto avec le contenu cryptographique et structuré du code-barres AAMVA au verso.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | Numéro de permis ou de document imprimé au recto de la carte (par exemple, D1234567). |
| `firstName` | `string` | Yes | — | Prénom de la personne (par exemple, JOHN). |
| `lastName` | `string` | Yes | — | Nom de famille de la personne (par exemple, DOE). |
| `backImage` | `string` | Conditional | — | Image encodée en base64 ou URL HTTPS publique du code-barres au verso. Requise si rawBarcode est omis. Example: `https://cdn.example.com/id-back-california.jpg`. |
| `rawBarcode` | `string` | Conditional | — | Contenu textuel brut du code-barres PDF417 ANSI/AAMVA. Requis si backImage est omis. |
| `dateOfBirth` | `string` | No | — | Date de naissance au format YYYY-MM-DD (par exemple, 1990-01-15). |
| `state` | `string` | No | — | Abréviation attendue de l'État américain, à deux lettres (par exemple, CA). |

### Example Request Body

```json
{
  "licenseNumber": "D1234567",
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "state": "CA",
  "backImage": "https://cdn.example.com/id-back-california.jpg"
}
```

### Sample Responses

#### 200 (Verified Match / Confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "isAuthentic": true,
    "matchScore": 1,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-01-15",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Discrepancy / Tampering Suspected)

```json
{
  "data": {
    "verdict": "discrepancy",
    "isAuthentic": false,
    "matchScore": 0.65,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 0.3,
      "lastName": 1,
      "dateOfBirth": 0,
      "state": 1
    },
    "discrepancies": [
      {
        "field": "dateOfBirth",
        "expected": "1990-01-15",
        "barcodeValue": "1985-06-20",
        "message": "Date of birth in barcode does not match input value."
      },
      {
        "field": "firstName",
        "expected": "JOHN",
        "barcodeValue": "JONATHAN",
        "message": "First name variation exceeds similarity threshold."
      }
    ],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JONATHAN",
      "lastName": "DOE",
      "dateOfBirth": "1985-06-20",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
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
  "message": "licenseNumber, firstName, lastName, and either backImage or rawBarcode are required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while cross-referencing document fields. Please retry."
}
```

L'**API de recoupement des permis de conduire des États-Unis** lutte contre la fraude documentaire physique et la fabrication d'identités synthétiques en corrélant mathématiquement les données du recto d'une pièce d'identité avec le code-barres 2D PDF417 AAMVA encodé au verso.

Dans les fraudes à l'identité, les fraudeurs modifient souvent le texte ou la photo du recto sans toucher au code-barres du verso, ou fabriquent des codes-barres qui ne correspondent pas. Ce service compare, sous-champ par sous-champ, le numéro de permis, le nom complet, la date de naissance, la juridiction émettrice et la date d'expiration, et produit des scores de correspondance déterministes par champ, des alertes de divergence et un verdict global d'authenticité.

---

## Référence de l'API

### Remarques

- **Défense contre la fraude et la falsification :** les fraudeurs modifient souvent les informations du recto (comme les noms ou l'année de naissance, pour contourner les limites d'âge) avec un logiciel de retouche photo, sans réencoder le code-barres 2D complexe du verso. Le recoupement détecte 100 % de ces altérations limitées au recto.
- **Classification des verdicts :** la propriété `verdict` vaut `"confirmed"` lorsque tous les champs critiques atteignent des seuils de confiance élevés, `"discrepancy"` lorsqu'un ou plusieurs champs clés divergent, ou `"invalid_barcode"` si le contenu du code-barres au verso est mal formé ou illisible.
- **Score déterministe par champ :** `fieldScores` fournit des valeurs de confiance détaillées, de `0.0` (aucune correspondance) à `1.0` (correspondance canonique exacte), pour chaque identifiant comparé.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **Correspondance authentique confirmée** | `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"`, `dateOfBirth: "1990-01-15"`, `state: "CA"` | `200 OK` — `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1`, `discrepancies: []` |
| **Non-concordance : falsifié / contrefait** | `licenseNumber: "TAMPERED999"`, `firstName: "JOHN"`, `lastName: "DOE"`, `state: "CA"` | `200 OK` — `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: ["licenseNumber"]` |
| **Code-barres illisible** | `licenseNumber: "UNREADABLE"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **Paramètres manquants** | Omettez les champs obligatoires du recto ou du code-barres | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/usa/driver-license/cross-check
```

- Paramètres du corps : `licenseNumber`, `firstName`, `lastName`, `backImage`, `rawBarcode`, `dateOfBirth`, `state`
