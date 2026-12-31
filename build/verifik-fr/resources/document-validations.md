# Validations de documents

> Système de vérification central qui traite et valide les documents d'identité des utilisateurs

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/document-validations/
### Présentation

Les validations de documents constituent le système de vérification central de Verifik : elles traitent et valident les documents d'identité des utilisateurs pendant l'inscription d'application. Voyez-les comme le contrôle qualité qui garantit que les documents sont authentiques, lisibles et conformes à l'identité déclarée par l'utilisateur.

### Fonctionnement des validations de documents

Chaque validation de document représente une session unique de vérification qui traite les documents d'identité soumis par l'utilisateur. Lorsqu'une personne téléverse ou scanne sa pièce d'identité, son passeport ou son permis, Verifik crée une validation de document pour analyser le document, en extraire les informations et vérifier son authenticité.

Les validations de documents prennent actuellement en charge les types suivants :

* **validation** - Processus standard de vérification de document
* **login** - Vérification de document pour les flux de connexion
* **signup** - Vérification de document pour l'inscription de nouveaux utilisateurs
* **ocr** - Traitement par reconnaissance optique de caractères
* **demo** - À des fins de démonstration et de test

### Ce que suivent les validations de documents

Les validations de documents sont des systèmes complets qui traitent tous les aspects des documents d'identité :

#### Informations sur le document

* Type et catégorie de document (pièce d'identité, passeport, permis)
* Numéro du document et données d'identification
* Vérification du pays et de la nationalité
* Extraction de l'âge et du sexe

#### Processus de vérification

* Mode de saisie (appareil photo, téléversement de fichier ou non défini)
* Évaluation de la qualité et de la lisibilité du document
* Extraction et validation du texte par OCR
* Vérification des éléments de sécurité

#### Résultats de validation

* Vérification de l'authenticité du document
* Validation de l'exactitude des informations
* Détection des éléments de sécurité
* Évaluation et notation du risque

### Endpoints de l'API

#### Créer une validation de document

`POST https://api.verifik.co/v2/document-validations`

#### Lister toutes les validations de documents

`GET https://api.verifik.co/v2/document-validations`

#### Récupérer une validation de document

`GET https://api.verifik.co/v2/document-validations/{validationId}`

#### Mettre à jour une validation de document

`PUT https://api.verifik.co/v2/document-validations/{validationId}`

#### Supprimer une validation de document

`DELETE https://api.verifik.co/v2/document-validations/{validationId}`

### Structure de l'objet Document Validation

```json
{
  "id": "validation_123456789",
  "documentType": "passport",
  "status": "completed",
  "documentInfo": {
    "documentNumber": "123456789",
    "country": "US",
    "nationality": "American",
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "gender": "Male"
  },
  "verificationResults": {
    "authenticity": "passed",
    "quality": "good",
    "ocrAccuracy": 0.98,
    "securityFeatures": "detected"
  },
  "riskScore": 0.15,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### Cas d'usage

* Vérification d'identité - Vérifiez l'identité des utilisateurs grâce à la validation de documents
* Conformité - Respectez les exigences réglementaires en matière de vérification de documents
* Prévention de la fraude - Détectez les documents frauduleux ou manipulés
* Extraction de données - Extrayez des données structurées des documents d'identité
}
```

## Use Cases

- **Identity Verification**: Verify user identity through document validation
- **Compliance**: Meet regulatory requirements for document verification
- **Fraud Prevention**: Detect fraudulent or manipulated documents
- **Data Extraction**: Extract structured data from identity documents
