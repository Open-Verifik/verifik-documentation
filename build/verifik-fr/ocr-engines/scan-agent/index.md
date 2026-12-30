# Scan Agent

> Endpoint de l'agent OCR SmartScan (POST /v2/ocr/scan-agent) pour l'extraction structurée de documents recto verso, avec validation facultative du code-barres PDF417 de la cédula colombienne.
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-agent/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-agent`

Agent d'extraction documentaire par IA SmartScan pour les pièces d'identité à une ou deux faces. Extrait des champs structurés selon les règles du flux de projet ou des modèles personnalisés, définit validationMethod sur SCAN_AGENT et effectue, en option, le recoupement du code-barres PDF417 de la cédula colombienne.

- Capture recto et verso
- Code-barres PDF417 colombien facultatif
- Soumis à la politique de conservation des données

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Image du recto du document en Base64 brut, URI de données `data:image/...;base64,...` ou URL HTTPS. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | Image facultative du verso du document (requise pour décoder le code-barres PDF417 de la cédula colombienne). Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `documentType` | `string` | No | — | Indication facultative du type de document (par exemple `CC`, `DNI`, `INE`, `PA`). |
| `template` | `string` | No | — | ObjectId facultatif à 24 caractères hexadécimaux d'un Scan Template, pour fixer le schéma et les champs d'extraction. |
| `project` | `string` | No | — | ObjectId facultatif à 24 caractères hexadécimaux du Project associé à cette extraction. |
| `projectFlow` | `string` | No | — | ObjectId facultatif à 24 caractères hexadécimaux du ProjectFlow qui fournit les règles d'extraction et de code-barres du flux. |
| `documentValidationId` | `string` | No | — | ObjectId facultatif à 24 caractères hexadécimaux du `DocumentValidation` auquel rattacher l'extraction. |
| `colombianBarcodeValidation` | `boolean` | No | `false` | When `true`, runs Colombian cédula PDF417 barcode anti-fraud validation on `backImage` and attaches results under `OCRExtraction.barcodeValidation`. If omitted, the `projectFlow` setting applies. |
| `barcodeReadAttempts` | `integer` | No | — | Nombre facultatif de tentatives de décodage du code-barres (`1`–`20`) lorsque `colombianBarcodeValidation` est activé. |

L'ancien alias `POST /v2/ocr/scan-gpt` partage la même famille d'extraction `SCAN_AGENT` (`image` requis ; `documentType`, `backImage`, `template` facultatifs). Les nouvelles intégrations doivent utiliser `POST /v2/ocr/scan-agent`.

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentType": "CC",
  "colombianBarcodeValidation": true
}
```

### Sample Responses

#### 200 OK (with Barcode)

Extraction structurée avec recoupement confirmé du code-barres PDF417 colombien.

```json
{
  "data": {
    "validationMethod": "SCAN_AGENT",
    "OCRExtraction": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "firstName": "MARIA",
      "lastName": "LOPEZ GARCIA",
      "barcodeValidation": {
        "verdict": "confirmed",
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
          "firstName": 0.98,
          "lastName": 0.97
        },
        "disagreements": []
      }
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 3:00 PM"
  },
  "id": "SA12B"
}
```

#### 401 Unauthorized

Jeton Bearer absent ou invalide.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

Champ obligatoire non valide ou manquant.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

**Scan Agent** est le point d'entrée OCR de SmartScan, utilisé par les flux de projet entraînés et les intégrations API directes pour extraire des champs structurés des pièces d'identité. Il complète [Scan Prompt](/verifik-fr/ocr-engines/scan-prompt) (prompts flexibles) et [Scan Studio](/verifik-fr/ocr-engines/scan-studio) (modèles v3 entraînés).

## Validation du code-barres colombien {#colombian-barcode-validation}

Pour les flux **CC** colombiens, le recoupement du code-barres agit comme un **bouclier antifraude automatisé**. Si un fraudeur présente une carte dont le recto a été falsifié (nom ou numéro du document modifié), la validation du code-barres signale automatiquement la divergence (**`verdict: "mismatch"`**) et marque l'inscription pour examen manuel (`NEEDS_MANUAL_VERIFICATION`). Si le code-barres lui-même a été falsifié ou corrompu, le décodage échoue (**`verdict: "unreadable"`**).

Activez la validation du code-barres à l'un de ces endroits :

1. **Flux de projet** — activez **`colombianBarcodeValidation`** dans les paramètres du flux de projet SmartScan / SmartEnroll du panneau client Verifik.
2. **Corps de la requête** — transmettez **`colombianBarcodeValidation: true`** à `POST /v2/ocr/scan-agent` pour forcer la lecture lors de cet appel (utile pour les tests ou les intégrations API ponctuelles).

Lorsque la validation est activée et qu'une image exploitable du **verso** est présente, l'extraction OCR inclut **`barcodeValidation`** avec les mêmes verdicts et champs que l'API de code-barres autonome (`decoded` / `unreadable`, ou `confirmed` / `mismatch` / `unreadable` lorsque le flux fournit des données à recouper).

Référence de l'API autonome, guide de prévention de la fraude et règles de facturation : [Colombie — Code-barres de la Cédula (PDF417)](/verifik-fr/identity-validation/colombia/colombian-cedula-barcode).

## Conservation des données

Les scans non liés à un projet suivent la politique de [conservation des données](/verifik-fr/getting-started/data-retention) du compte. La politique par défaut est `store`.

| | Réponse immédiate | Enregistrement de numérisation sauvegardé |
| --- | --- | --- |
| `url`, `backUrl` | Liens `https` qui expirent au bout d'une heure. Ce ne sont jamais des URI `data:`. | Les fichiers image référencés ne sont conservés que pendant la durée prévue par la politique sélectionnée. |
| Champs extraits | Valeurs complètes, telles que lues sur le document. | Masquées pour les enregistrements stockés ; après une purge, les champs personnels conservés ne gardent que les quatre derniers caractères. |

Les scans SmartEnroll liés à une inscription d'application suivent les politiques du compte, du projet et du flux. Un réglage enfant ne peut pas assouplir une politique parente plus stricte. Les changements de politique s'appliquent aux nouveaux scans ; les anciennes entrées conservent la règle de conservation attribuée lors de leur création.

## Remarques

- La validation du code-barres exige une image nette du **verso** ; avec un recto seul, l'étape du code-barres est ignorée ou marquée **`unreadable`**.
- La consommation de crédits suit la configuration de votre fonctionnalité **SmartScan / smartENROLL** (panneau client ou Postman). Consultez la [présentation de Smart Scan](/verifik-fr/smart-scan).
- La capture de documents hébergée peut aussi effectuer la validation du code-barres lorsque le projet l'active — consultez [Validation de documents d'inscription d'application](/verifik-fr/resources/document-validations/create-an-app-registration-document-validation#colombian-cedula-barcode).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-agent
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres du corps : `image`, `backImage`, `documentType`, `template`, `project`, `projectFlow`, `documentValidationId`, `colombianBarcodeValidation`, `barcodeReadAttempts`.
