# Colombie — Code-barres de la cédula (PDF417)

> Décodez, et recoupez si vous le souhaitez, le code-barres PDF417 au dos d'une cédula colombienne à partir d'une image du verso, via POST /v2/co/cedula/barcode.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity-validation/colombia/colombian-cedula-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/co/cedula/barcode`

Même chemin sur l'hôte de l'application : POST https://verifik.app/v2/co/cedula/barcode.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `backImage` | `string` | Yes | — | Verso de la cédula en base64 (avec ou sans préfixe data:) ou URL HTTPS publique de l'image. Le code-barres doit être visible et net. Example: `https://example.com/sample-cedula-back.jpg`. |
| `documentType` | `string` | No | `s` | Type de document. Par défaut : CC. |
| `documentNumber` | `string` | No | — | Recoupement : NUIP / numéro du document à comparer avec les données du code-barres. |
| `firstName` | `string` | No | — | Recoupement : prénom(s) à comparer. |
| `lastName` | `string` | No | — | Recoupement : nom(s) de famille à comparer. |
| `gender` | `string` | No | — | Recoupement : code ou libellé de genre à comparer. |
| `dateOfBirth` | `string` | No | — | Recoupement : date de naissance à comparer (utilisez le même format que celui enregistré pour la personne, par ex. DD/MM/YYYY). |
| `bloodType` | `string` | No | — | Recoupement : groupe sanguin à comparer. |
| `crossCheck` | `object` | No | — | Alternative aux champs de recoupement de premier niveau. Mêmes clés : documentNumber, firstName, lastName, gender, dateOfBirth, bloodType. Si les deux sont envoyés, l'API les fusionne et les champs explicites du corps sont prioritaires. |
| `barcodeReadAttempts` | `number` | No | `retry` | Limite facultative du nombre de tentatives de lecture internes lorsque l'image est difficile (reflets, flou). Si elle est omise, le service utilise son nombre de tentatives par défaut. |

### Example Request Body

```json
{
  "backImage": "https://example.com/sample-cedula-back.jpg",
  "documentType": "CC",
  "crossCheck": {
    "documentNumber": "1234567890",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "gender": "F",
    "dateOfBirth": "15/03/1992",
    "bloodType": "O+"
  }
}
```

### Sample Responses

#### 200 (decoded)

```json
{
  "data": {
    "verdict": "decoded",
    "attempts": 1,
    "decoded": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:30 PM"
  },
  "id": "BC9A2"
}
```

#### 200 (cross-check confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "attempts": 2,
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "matchScores": {
      "documentNumber": 1,
      "firstName": 0.98,
      "lastName": 0.97,
      "gender": 1,
      "dateOfBirth": 1,
      "bloodType": 1
    },
    "disagreements": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:31 PM"
  },
  "id": "BC9A3"
}
```

#### 200 (cross-check mismatch)

```json
{
  "data": {
    "verdict": "mismatch",
    "attempts": 1,
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "matchScores": {
      "documentNumber": 1,
      "lastName": 0.42
    },
    "disagreements": [
      "lastName"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:32 PM"
  },
  "id": "BC9A4"
}
```

#### 200 (unreadable)

```json
{
  "data": {
    "verdict": "unreadable",
    "attempts": 3,
    "reason": "Barcode could not be read from the supplied image."
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:33 PM"
  },
  "id": "BC9A5"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "backImage is required"
}
```

Lisez le **code-barres PDF417** imprimé au **verso** d'une *cédula de ciudadanía* (CC) colombienne. Utilisez cet endpoint lorsque vous disposez déjà d'une image du verso de la carte et souhaitez extraire du code-barres des champs d'identité lisibles par machine, avec une comparaison approximative facultative par rapport aux valeurs obtenues ailleurs (OCR, saisie de l'utilisateur ou consultation `/v2/co/cedula` antérieure).

Il ne s'agit **pas** d'une consultation d'identité auprès de la Registraduría ou de la Procuraduría. Pour obtenir le nom officiel à partir du numéro du document, utilisez [Citoyen colombien](/verifik-fr/identity/colombia) (`GET/POST /v2/co/cedula`). Pour la validation du code-barres dans les flux SmartScan, consultez [Scan Agent — Code-barres colombien](/verifik-fr/ocr-engines/scan-agent#colombian-barcode-validation).

:::important Lutte contre la fraude et détection de l'altération de documents
Cet endpoint est spécialement conçu comme un **mécanisme antifraude essentiel**. Dans les cas de fraude réels, les fraudeurs modifient souvent le texte imprimé ou la photo au recto de la cédula, mais ne peuvent pas falsifier le code-barres 2D PDF417 propriétaire au verso. Le recoupement du code-barres avec l'OCR du recto révèle immédiatement une altération physique (**`verdict: "mismatch"`**). De plus, toute tentative d'altérer ou de maculer le code-barres lui-même endommage ses mots de code de correction d'erreurs Reed-Solomon, ce qui fait échouer entièrement la lecture (**`verdict: "unreadable"`**).

## Prévention de la fraude : comment les cédulas falsifiées sont détectées

Dans la fraude à l'identité colombienne, les escrocs falsifient rarement de toutes pièces un code-barres 2D valide. Ils modifient plutôt le texte imprimé ou la photo au recto d'une carte volée ou synthétique, avec un logiciel graphique ou par altération physique (par exemple en changeant le numéro du document ou les noms du titulaire).

### Deux principaux vecteurs d'attaque et pourquoi ils échouent

1. **Altération du recto (noms ou NUIP modifiés)**
   - Le fraudeur modifie le texte du recto, mais le **code-barres PDF417 du verso reste intact** et conserve les données légitimes du citoyen encodées par la *Registraduría Nacional del Estado Civil*.
   - Lorsque vous fournissez les valeurs OCR du recto via `crossCheck` (ou activez la validation du code-barres dans SmartScan / SmartEnroll), Verifik recoupe les valeurs du recto avec le code-barres décodé.
   - Toute divergence donne **`verdict: "mismatch"`** et indique précisément les champs falsifiés dans **`disagreements`** (par exemple `["documentNumber", "firstName"]`). Dans SmartEnroll et les parcours d'inscription hébergés, cela interrompt automatiquement l'onboarding automatisé et signale le dossier pour vérification manuelle (`NEEDS_MANUAL_VERIFICATION`).

2. **Falsification du code-barres ou insertion d'un code-barres synthétique**
   - Si un fraudeur tente d'altérer physiquement, de maculer ou de recomposer la matrice du code-barres pour dissimuler son identité ou la faire correspondre à un recto falsifié, les mots de code de **correction d'erreurs Reed-Solomon du PDF417** échouent.
   - Le moteur de décodage ne parvient pas à reconstituer le symbole et renvoie **`verdict: "unreadable"`** avec `reason: "barcode_not_detected"`.
   - Si un fraudeur tente de générer un code-barres arbitraire, l'analyseur de Verifik valide la structure d'octets officielle de la Registraduría. Tout format non valide est rejeté ou aboutit à un `mismatch` lors du recoupement avec les champs du recto.

> **TIP: Bonne pratique antifraude**
Pour l'onboarding automatisé et l'évaluation des risques KYC, capturez toujours les images du **recto** et du **verso** d'une Cédula colombienne. Tout résultat avec `verdict: "mismatch"` doit être considéré comme un indice explicite de document altéré, contrefait ou frauduleux.

### Facturation

- Les réponses **HTTP 200** sont **facturées**, y compris lorsque `data.verdict` vaut **`unreadable`** (le service a tenté une lecture facturable du code-barres).
- Les erreurs de validation **HTTP 409** (`backImage` manquant, payload non valide, etc.) ne sont **pas** facturées, conformément à la [Politique de facturation et de consommation de crédits](/verifik-fr/legal/billing-policy).
- Le nombre de crédits dépend de votre **tarification configurée par fonctionnalité** (panneau client, collection Postman ou responsable de compte). Cette page n'indique pas de prix fixe.

### Remarques

- Utilisez une image du **verso** où le code-barres PDF417 est entièrement visible ; les captures du recto seul renverront **`unreadable`**.
- `backImage` accepte les mêmes formats **base64** ou **URL HTTPS** que les autres endpoints de vision de Verifik (par exemple [Détection de visage](/verifik-biometrics-apis/liveness/face-detection)).
- Le recoupement compare les valeurs que vous fournissez au contenu du code-barres ; il n'appelle **pas** `/v2/co/cedula` ni la Registraduría en votre nom.
- Voir aussi : [Guide des documents d'identité en Colombie](/verifik-fr/identity-validation/colombia/colombia-identity-documents-guide) · [SmartScan Scan Agent](/verifik-fr/ocr-engines/scan-agent) · [Validation de documents d'inscription d'application](/verifik-fr/resources/document-validations/create-an-app-registration-document-validation).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/co/cedula/barcode
```

- Paramètres du corps : `backImage`, `documentType`, `documentNumber`, `firstName`, `lastName`, `gender`, `dateOfBirth`, `bloodType`, `crossCheck`, `barcodeReadAttempts`
