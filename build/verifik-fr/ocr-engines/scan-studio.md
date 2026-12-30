# Scan Studio

> Scan Studio offre une solution fluide et efficace pour extraire les informations essentielles des documents numérisés grâce à une technologie de reconnaissance optique de caractères (OCR) de pointe. Scan Studio extrait et interprète avec précision les données d'une grande variété de documents numérisés et fournit les informations extraites sous forme de texte OCR structuré, accompagné de libellés correspondants pour faciliter l'intégration et l'utilisation.
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-studio/

> **WARNING: Obsolète — Migrez vers Scan Agent**
**Scan Studio est obsolète et remplacé par [Scan Agent](/verifik-fr/ocr-engines/scan-agent) (`POST /v2/ocr/scan-agent`).** Les nouvelles intégrations doivent utiliser **Scan Agent** pour une meilleure précision globale sur les documents, des recoupements natifs de la MRZ et du code-barres PDF417 colombien, et une intégration fluide avec SmartScan et la Vivacité des documents.

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

Ancien endpoint OCR de Scan Studio. Pour toute nouvelle intégration, utilisez Scan Agent (POST /v2/ocr/scan-agent).

- Obsolète — Utilisez Scan Agent
- Champs normalisés et scores de confiance
- v2 obsolète (suppression le 25 novembre 2026)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Image encodée en Base64 ou URL HTTPS où l'image du document est hébergée. Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

Extraction OCR v3 structurée avec valeurs normalisées, polygones de délimitation et niveau de confiance par champ.

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

Payload de requête mal formé ou image illisible.

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

documentType est absent ou ne figure pas dans la liste des valeurs prises en charge.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: Avis d'obsolescence**
**La version 2 de l'API Scan Studio est obsolète et sera supprimée le 25 novembre 2026.** Migrez vers le nouvel endpoint v3 (`POST https://api.verifik.co/v3/ocr/scan-studio`) pour continuer à bénéficier du support et de fonctionnalités améliorées.

## Principales différences entre v2 et v3

| Fonctionnalité | Version 2 | Version 3 |
|---------|-----------|-----------|
| **Structure des champs** | Champs organisés dans l'objet `fields` avec `kind`, `value`, `content`, `confidence` | Champs organisés en tableau avec `type`, `mentionText`, `confidence`, `textAnchor`, `pageAnchor` |
| **Zones de délimitation** | Utilise des coordonnées `polygon` en pixels absolus | Utilise `normalizedVertices` avec des coordonnées relatives (0–1) |
| **Scores de confiance** | Un seul score de confiance par champ | Score de confiance amélioré et plus précis |
| **Champs supplémentaires** | Champs de base du document | Champs supplémentaires tels que `country`, `documentCategory`, `nationality` |
| **Valeurs normalisées** | Texte brut extrait uniquement | Inclut `normalizedValue` pour les dates et autres données structurées |
| **Structure de la réponse** | Comprend les champs `age`, `gender` | Comprend aussi les champs `age`, `gender`, ainsi que `country`, `documentCategory` |
| **Identification des champs** | Utilise les noms de champs comme clés | Utilise `id` et `type` pour mieux identifier les champs |

### Avantages de la migration

- **Précision accrue** : meilleure précision OCR et score de confiance amélioré
- **Meilleure structure** : données de champs mieux organisées avec coordonnées normalisées
- **Données supplémentaires** : extraction plus complète des informations du document
- **Pérennité** : développement actif et support de la v3

### Fonctionnalités

- **Modèles pré-entraînés** : s'appuie sur des modèles pré-entraînés développés par Verifik pour des performances exceptionnelles
- **Haute précision** : extraction de données très précise, avec un score de confiance pour chaque champ
- **Données structurées** : renvoie des champs organisés avec zones de délimitation et niveaux de confiance
- **Plusieurs types de documents** : prend en charge diverses pièces d'identité et documents officiels
- **Processus de validation** : toutes les informations extraites font l'objet d'une validation et d'une vérification rigoureuses
- Le paramètre `cropFace` contribue à améliorer la précision en se concentrant sur le contenu du document.

### Exemples de pièces d'identité

- [Carte d'identité colombienne](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [INE du Mexique](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## Version 2 (obsolète)

> **DANGER: Obsolète**
**Cette version est obsolète et sera supprimée le 25 novembre 2026.** Migrez vers la v3 pour continuer à bénéficier du support.

Voir la référence de l'ancien endpoint version 2 (POST /v2/ocr/scan-studio)

**Endpoint :** `POST https://api.verifik.co/v2/ocr/scan-studio`

L'ancien endpoint v2 accepte les mêmes paramètres `image` et `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`) et renvoie `OCRExtraction.details.fields`, indexé par nom de champ, ainsi qu'un objet d'avis `deprecation` pointant vers `https://api.verifik.co/v3/ocr/scan-studio`.

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de corps requis : `image` (chaîne Base64 ou URL HTTPS), `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`).
