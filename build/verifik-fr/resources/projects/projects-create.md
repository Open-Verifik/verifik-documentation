# Créer un projet

> Créer un nouveau projet KYC, avec une configuration de flux de projet facultative
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/projects-create/

### Endpoint

**POST** `https://api.verifik.co/v3/projects`

Créez un nouveau projet KYC avec une configuration complète. Vous pouvez créer un projet de base avec un minimum de champs ou inclure la configuration complète d'un flux de projet dans une seule requête.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom du projet (60 caractères maximum) Example: `My KYC Project`. |
| `allowedCountries` | `array` | Yes | — | Pays autorisés pour l'inscription. Indiquez les noms de pays (par exemple "United States") ou "All" pour tous les pays. Les documents acceptés se configurent toujours par pays dans le flux de projet. |
| `defaultLanguage` | `string` | No | `en` | Langue par défaut de l'interface et des OTP pour la personne inscrite lorsque la requête ne précise pas language (par exemple en, es). Par défaut : "en". |
| `contactEmail` | `string` | Yes | — | E-mail de contact (format d'e-mail valide) Example: `admin@example.com`. |
| `privacyUrl` | `string` | Yes | — | URL de la politique de confidentialité (format d'URL valide) Example: `https://example.com/privacy`. |
| `termsAndConditionsUrl` | `string` | Yes | — | URL des conditions générales (format d'URL valide) Example: `https://example.com/terms`. |
| `dataProtection` | `object` | Yes | — | Informations sur le délégué à la protection des données |
| `identifier` | `string` | No | — | Identifiant du projet |
| `currentStep` | `number` | No | — | Étape de configuration actuelle |
| `lastStep` | `number` | No | — | Dernière étape terminée |
| `demoMode` | `boolean` | No | — | Activer le mode démo pour les tests |
| `demoOTP` | `string` | No | — | OTP de démonstration (6 chiffres), généré automatiquement s'il n'est pas fourni |
| `branding` | `object` | No | — | Configuration de la marque du projet |
| `projectFlow` | `object` | No | — | Configuration du flux de projet |
| `projectFlowType` | `string` | No | — | Type de flux de projet (requis si projectFlow est fourni) |

### Example Request Body

```json
{
  "name": "My KYC Project",
  "allowedCountries": [
    "United States"
  ],
  "contactEmail": "admin@example.com",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "dataProtection": {
    "name": "John Doe",
    "email": "dpo@example.com",
    "address": "123 Main St",
    "city": "New York",
    "country": "United States",
    "postalCode": "10001"
  }
}
```

### Sample Responses

#### 201

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": null,
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 0,
    "lastStep": 0,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "bgColor": "#01236D",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#B2BDD3",
      "buttonTxtColor": "#FFFFFF",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#000000",
      "logo": null,
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid request body",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 409

```json
{
  "message": "Country not supported. contact support to help you include your country to our list.",
  "code": "MissingParameter",
  "status": 409,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### Objet de protection des données

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `name` | string | Oui | Nom du DPO |
| `email` | string | Oui | E-mail du DPO (format d'e-mail valide) |
| `address` | string | Oui | Adresse principale |
| `address2` | string | No | Adresse secondaire |
| `city` | string | Oui | Ville |
| `country` | string | Oui | Pays |
| `postalCode` | string | Oui | Code postal (3 à 12 caractères alphanumériques, espaces et traits d'union autorisés) |

#### Objet flux de projet

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `target` | string | Oui | Public cible (`personal`) |
| `type` | string | Oui | Type de flux (`onboarding`) |
| `signUpForm` | object | No | Configuration du formulaire d'inscription |
| `documents` | object | No | Paramètres de vérification de document |
| `liveness` | object | No | Paramètres de vérification biométrique |
| `steps` | object | No | Configuration des étapes |
| `integrations` | object | No | Paramètres d'intégration |

### Remarques

- **Mode démo** : lorsque `demoMode: true` est défini sans `demoOTP`, le système génère automatiquement un OTP aléatoire à 6 chiffres. Dans les environnements de développement, le mode démo est activé automatiquement.
- **Flux de projet** : en production, créez des projets complets avec la configuration projectFlow dans une seule requête pour garantir la cohérence.
- **Validation** : tous les champs sont validés ; des champs requis manquants ou des valeurs non valides entraînent des erreurs de validation.
- **Protection des données** : le `postalCode` doit comporter de 3 à 12 caractères alphanumériques ; les espaces et les traits d'union sont autorisés.
- **Types de documents** : lorsque `steps.document` n'est pas "skip", `verificationMethods` et `documentTypes` sont requis.
- **Détection de vivacité** : plage de `minScore` : 0.52–0.9 ; plage de `searchMinScore` : 0.7–0.95.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v3/projects
```

- Paramètres du corps : `name`, `allowedCountries`, `defaultLanguage`, `contactEmail`, `privacyUrl`, `termsAndConditionsUrl`, `dataProtection`, `identifier`, `currentStep`, `lastStep`, `demoMode`, `demoOTP`, `branding`, `projectFlow`, `projectFlowType`
