# États-Unis — Code-barres du permis de conduire (AAMVA PDF417)

> Analysez et validez les codes-barres PDF417 des permis de conduire américains conformes aux normes AAMVA, à partir de chaînes brutes de code-barres ou d'images du verso du document.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity-validation/united-states/driver-license-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/barcode`

Analysez et extrayez des données d'identité structurées à partir du contenu ou de l'image du code-barres au verso d'un permis de conduire américain.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rawBarcode` | `string` | Conditional | — | Chaîne de texte PDF417 brute ANSI/AAMVA obtenue par un lecteur matériel de codes-barres 2D ou un SDK client. Requise si backImage est omis. |
| `backImage` | `string` | Conditional | — | Chaîne d'image encodée en base64 ou URL HTTPS publique du verso du permis de conduire. Requise si rawBarcode est omis. Example: `https://cdn.example.com/id-back-california.jpg`. |
| `licenseNumber` | `string` | No | — | Numéro de permis de conduire attendu, pour confirmer la correspondance lors de l'analyse. |
| `state` | `string` | No | — | Abréviation postale attendue de l'État américain, à deux lettres (par exemple, CA, FL, NY, TX). |

### Example Request Body

```json
{
  "backImage": "https://cdn.example.com/id-back-california.jpg",
  "state": "CA"
}
```

### Sample Responses

#### 200 (Barcode Decoded Successfully)

```json
{
  "data": {
    "iin": "636014",
    "issuerName": "California",
    "state": "CA",
    "licenseNumber": "D1234567",
    "firstName": "JOHN",
    "middleName": "QUINCY",
    "lastName": "PUBLIC",
    "dateOfBirth": "1990-01-15",
    "age": 36,
    "expirationDate": "2028-01-15",
    "issueDate": "2023-01-15",
    "isExpired": false,
    "isRealIdCompliant": true,
    "address": {
      "street": "123 EL CAMINO REAL",
      "city": "SACRAMENTO",
      "state": "CA",
      "postalCode": "95814"
    },
    "licenseClass": "C",
    "endorsements": "NONE",
    "restrictions": "NONE",
    "sex": "M",
    "height": "5-10",
    "eyeColor": "BRO",
    "rawAamva": {
      "DCA": "C",
      "DCB": "NONE",
      "DCD": "NONE",
      "DBA": "20280115",
      "DCS": "PUBLIC",
      "DAC": "JOHN",
      "DAD": "QUINCY",
      "DBD": "20230115",
      "DBB": "19900115",
      "DBC": "1",
      "DAY": "BRO",
      "DAU": "070 in",
      "DAG": "123 EL CAMINO REAL",
      "DAI": "SACRAMENTO",
      "DAJ": "CA",
      "DAK": "958140000",
      "DAQ": "D1234567"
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
  "message": "Either rawBarcode or backImage must be provided."
}
```

#### 422 (Unprocessable Entity)

```json
{
  "code": "UnreadableBarcode",
  "message": "Could not detect or decode a valid AAMVA PDF417 barcode from the provided image. Please ensure sufficient lighting and focus."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while processing the barcode data. Please retry."
}
```

L'**API de code-barres des permis de conduire des États-Unis** décode, normalise et valide le code-barres bidimensionnel PDF417 figurant au verso des permis de conduire et cartes d'identité délivrés par les 50 États américains, le District de Columbia et les territoires des États-Unis.

Conçue pour respecter la norme Card Design Standard (CDS) de l'American Association of Motor Vehicle Administrators (**AAMVA**), l'API extrait les données démographiques, les identifiants du document, les dates d'expiration, les indicateurs de conformité REAL ID et les sous-fichiers de données lisibles par machine, à partir de la sortie brute d'un lecteur ou d'images prises avec un appareil photo.

---

## Référence de l'API

### Remarques

- **AAMVA Issuer Identification Number (IIN) :** le préfixe numérique à 6 chiffres identifie la juridiction émettrice (par exemple, `636014` désigne la Californie, `636010` la Floride et `636001` New York) selon les normes officielles d'administration des véhicules à moteur.
- **Vérification REAL ID :** les documents portant `isRealIdCompliant: true` satisfont aux normes légales fédérales du REAL ID Act pour l'embarquement sur les vols intérieurs et l'accès aux bâtiments fédéraux.
- **Calcul de l'âge et de l'expiration :** l'endpoint calcule automatiquement l'âge de la personne à partir de la date de naissance décodée et détermine en temps réel le booléen `isExpired` par rapport à la date UTC actuelle.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **Code-barres REAL ID valide de Californie** | `licenseNumber: "D1234567"`, `state: "CA"` (ou exemple de `rawBarcode`) | `200 OK` — `verdict: "decoded"`, `firstName: "JOHN"`, `lastName: "DOE"`, `iin: "636014"`, `issuerName: "California"`, `isRealIdCompliant: true` |
| **Code-barres illisible / non valide** | `licenseNumber: "UNREADABLE"` or `rawBarcode: "INVALID"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **Paramètres manquants** | Omettez `rawBarcode`, `backImage` et `licenseNumber` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/usa/driver-license/barcode
```

- Paramètres du corps : `rawBarcode`, `backImage`, `licenseNumber`, `state`
